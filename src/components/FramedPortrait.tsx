import Image from "next/image";
import CutGem from "@/components/ui/CutGem";
import s from "./FramedPortrait.module.css";

// The photo in the gothic arch frame. All layers share one box with the frame's aspect ratio.
export default function FramedPortrait({ src, alt }: { src: string; alt: string }) {
    return (
        <div className="relative aspect-[737/909] w-[200px] max-w-full desk:w-[340px]">
            <div aria-hidden="true" className={s.glow} />
            <div className={s.slot}>
                <Image
                    src={src}
                    alt={alt}
                    width={512}
                    height={512}
                    preload
                    sizes="(min-width: 761px) 290px, 170px"
                    className={s.photo}
                />
            </div>
            <div aria-hidden="true" className={s.ao} />
            <Image src="/portrait/frame.webp" alt="" width={1181} height={1353} preload className={s.frame} />
            <div className={s.gem}>
                <CutGem />
            </div>
        </div>
    );
}
