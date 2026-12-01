import MapStructure from "./MapStructure";
import obstacleIconSVG from "../icons/obstacle.svg";
import {Canvas2DContextTrackingWrapper} from "../../utils/Canvas2DContextTrackingWrapper";
import {considerHiDPI} from "../../utils/helpers";

const img = new Image();
img.src = obstacleIconSVG;

class ObstacleMapStructure extends MapStructure {
    public static TYPE = "ObstacleMapStructure";
    private label: string | undefined;

    constructor(x0: number, y0: number, label?: string) {
        super(x0, y0);

        this.label = label;
    }

    draw(ctxWrapper: Canvas2DContextTrackingWrapper, transformationMatrixToScreenSpace: DOMMatrixInit, scaleFactor: number): void {
        const ctx = ctxWrapper.getContext();
        const p0 = new DOMPoint(this.x0, this.y0).matrixTransform(transformationMatrixToScreenSpace);


        const scaledSize = {
            width: considerHiDPI(img.width) / (considerHiDPI(8) / scaleFactor),
            height: considerHiDPI(img.height) / (considerHiDPI(8) / scaleFactor)
        };

        ctx.drawImage(
            this.getOptimizedImage(img, scaledSize.width, scaledSize.height),
            p0.x - scaledSize.width / 2,
            p0.y - scaledSize.height / 2,
            scaledSize.width,
            scaledSize.height
        );

        if (this.label && scaleFactor >= considerHiDPI(28)) {
            ctxWrapper.save();

            ctx.textAlign = "center";
            ctx.font = `${considerHiDPI(32)}px "IBM Plex Sans", "Helvetica", sans-serif`;
            ctx.fillStyle = "rgba(255, 255, 255, 1)";
            ctx.strokeStyle = "rgba(18, 18, 18, 1)";

            ctx.lineWidth = considerHiDPI(2.5);
            ctx.strokeText(this.label, p0.x , p0.y + (scaledSize.height/2) + considerHiDPI(32));

            ctx.lineWidth = considerHiDPI(1);
            ctx.fillText(this.label, p0.x , p0.y + (scaledSize.height/2) + considerHiDPI(32));

            ctxWrapper.restore();
        }
    }

    getType(): string {
        return ObstacleMapStructure.TYPE;
    }
}

export default ObstacleMapStructure;
