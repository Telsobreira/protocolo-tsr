export interface FaceAnalysisResult {
    success: boolean;
    error?: string;
    scores?: {
        symmetry: number;
        jawline: number;
        chin: number;
        proportion: number;
        harmony: number;
    };
    keypoints?: Array<{ x: number; y: number; z?: number }>;
    jawlinePoints?: Array<{ x: number; y: number }>;
    symmetryLine?: { top: { x: number; y: number }; bottom: { x: number; y: number } };
    cheekPoints?: Array<{ x: number; y: number }>;
    chinPoint?: { x: number; y: number };
}

type Keypoint = { x: number; y: number; z?: number; name?: string };

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let cachedDetector: any = null;

function clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
}

function dist(a: Keypoint, b: Keypoint): number {
    return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
}

/** Distance from point P to line defined by two points A and B */
function distToLine(p: Keypoint, a: Keypoint, b: Keypoint): number {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.sqrt(dx * dx + dy * dy);
    if (len === 0) return dist(p, a);
    return Math.abs(dy * p.x - dx * p.y + b.x * a.y - b.y * a.x) / len;
}

async function initModel() {
    if (cachedDetector) return cachedDetector;

    const [fld, tf] = await Promise.all([
        import("@tensorflow-models/face-landmarks-detection"),
        import("@tensorflow/tfjs"),
    ]);

    await tf.ready();

    cachedDetector = await fld.createDetector(fld.SupportedModels.MediaPipeFaceMesh, {
        runtime: "mediapipe",
        solutionPath: "https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh",
        refineLandmarks: false,
        maxFaces: 1,
    });

    return cachedDetector;
}

function loadImage(dataUrl: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = dataUrl;
    });
}

// ── Score calculators ─────────────────────────────────────────────────────────

function calcSymmetry(kp: Keypoint[]): number {
    const centerTop = kp[10];
    const centerBot = kp[152];

    const leftIndices = [234, 227, 137, 177, 33];
    const rightIndices = [454, 447, 366, 401, 263];

    const diffs: number[] = [];
    for (let i = 0; i < leftIndices.length; i++) {
        const leftD = distToLine(kp[leftIndices[i]], centerTop, centerBot);
        const rightD = distToLine(kp[rightIndices[i]], centerTop, centerBot);
        const avg = (leftD + rightD) / 2;
        if (avg > 0) {
            diffs.push(Math.abs(leftD - rightD) / avg);
        }
    }

    if (diffs.length === 0) return 55;
    const avgDiff = diffs.reduce((s, d) => s + d, 0) / diffs.length;
    const raw = 100 - avgDiff * 200;
    return clamp(Math.round(raw), 30, 95);
}

function calcJawline(kp: Keypoint[]): number {
    const jawIndices = [234, 93, 132, 58, 172, 136, 150, 149, 176, 148, 152,
        377, 400, 378, 379, 365, 397, 288, 361, 323, 454];

    // Angle at the jaw corner (ear → chin → ear) — sharper = more defined
    const leftEar = kp[234];
    const rightEar = kp[454];
    const chin = kp[152];

    const angleL = Math.atan2(leftEar.y - chin.y, leftEar.x - chin.x);
    const angleR = Math.atan2(rightEar.y - chin.y, rightEar.x - chin.x);
    const jawAngleDeg = Math.abs((angleR - angleL) * (180 / Math.PI));

    // Wider angle from chin = softer jaw. Ideal ~120°, max ~160°.
    // Map 160° → 25, 110° → 90
    const raw = 90 - ((jawAngleDeg - 110) / 50) * 65;

    // Add subtle per-image variation from jawline curvature
    const faceWidth = dist(kp[234], kp[454]);
    const curvature = jawIndices.reduce((acc, idx) => {
        return acc + (chin.y - kp[idx].y) / faceWidth;
    }, 0) / jawIndices.length;
    const variation = (curvature * 30) % 8 - 4;

    return clamp(Math.round(raw + variation), 25, 90);
}

function calcChin(kp: Keypoint[]): number {
    const forehead = kp[10];
    const nose = kp[1];
    const chin = kp[152];

    const totalHeight = dist(forehead, chin);
    if (totalHeight === 0) return 50;

    const lowerThird = dist(nose, chin) / totalHeight;
    // Ideal lower third ~0.33
    const deviation = Math.abs(lowerThird - 0.33);
    const raw = 100 - deviation * 280;
    return clamp(Math.round(raw), 25, 90);
}

function calcProportion(kp: Keypoint[]): number {
    const forehead = kp[10];
    const browline = kp[107];
    const noseBase = kp[2];
    const chin = kp[152];

    const upper = dist(forehead, browline);
    const mid = dist(browline, noseBase);
    const lower = dist(noseBase, chin);
    const total = upper + mid + lower;

    if (total === 0) return 55;

    const uR = upper / total;
    const mR = mid / total;
    const lR = lower / total;
    const ideal = 1 / 3;

    const deviationSum = Math.abs(uR - ideal) + Math.abs(mR - ideal) + Math.abs(lR - ideal);
    const raw = 100 - deviationSum * 250;
    return clamp(Math.round(raw), 30, 90);
}

function calcHarmony(scores: { symmetry: number; jawline: number; chin: number; proportion: number }): number {
    const raw =
        scores.symmetry * 0.25 +
        scores.jawline * 0.30 +
        scores.chin * 0.25 +
        scores.proportion * 0.20;
    return clamp(Math.round(raw), 30, 85);
}

// ── Public API ────────────────────────────────────────────────────────────────

export async function analyzeFace(imageSource: string): Promise<FaceAnalysisResult> {
    try {
        const image = await loadImage(imageSource);
        const detector = await initModel();

        const faces = await detector.estimateFaces(image);

        if (!faces || faces.length === 0) {
            return { success: false, error: "no_face" };
        }

        const face = faces[0];
        const kp: Keypoint[] = face.keypoints;

        if (!kp || kp.length < 468) {
            return { success: false, error: "insufficient_keypoints" };
        }

        const symmetry = calcSymmetry(kp);
        const jawline = calcJawline(kp);
        const chin = calcChin(kp);
        const proportion = calcProportion(kp);
        const harmony = calcHarmony({ symmetry, jawline, chin, proportion });

        const jawlineIndices = [234, 93, 132, 58, 172, 136, 150, 149, 176, 148, 152,
            377, 400, 378, 379, 365, 397, 288, 361, 323, 454];

        return {
            success: true,
            scores: { symmetry, jawline, chin, proportion, harmony },
            keypoints: kp.map((p) => ({ x: p.x, y: p.y, z: p.z })),
            jawlinePoints: jawlineIndices.map((i) => ({ x: kp[i].x, y: kp[i].y })),
            symmetryLine: {
                top: { x: kp[10].x, y: kp[10].y },
                bottom: { x: kp[152].x, y: kp[152].y },
            },
            cheekPoints: [234, 454, 227, 447].map((i) => ({ x: kp[i].x, y: kp[i].y })),
            chinPoint: { x: kp[152].x, y: kp[152].y },
        };
    } catch (err) {
        console.error("[face-analysis]", err);
        return { success: false, error: "analysis_failed" };
    }
}
