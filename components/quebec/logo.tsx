import Image from "next/image"
import { Montserrat } from "next/font/google"
import logo from "@/assets/images/logo.png"
import { cn } from "@/lib/utils"

const montserrat = Montserrat({ weight: "700", subsets: ["latin"], display: "swap" })

/**
 * Montage provisoire : « Diangal » sous le logo EduPro existant.
 * A remplacer par un fichier unique quand le logo definitif sera dessine.
 * Tout est en `em` : la taille se regle avec un seul `text-[..px]`.
 */
export function QuebecLogo({ className }: { className?: string }) {
  return (
    <span role="img" aria-label="EduPro Diangal" className={cn("relative block h-[3.1em] w-[7.95em] text-[21px]", className)}>
      <Image src={logo} alt="" width={200} height={68} priority className="absolute left-[-0.2em] top-[-0.2em] h-[2.89em] w-auto max-w-none" />
      <span className={cn(montserrat.className, "absolute left-[2.66em] top-[1.95em] leading-none tracking-[-0.01em] text-[#292a62] dark:text-foreground")}>
        Diangal
      </span>
    </span>
  )
}
