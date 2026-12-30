// The one place gsap is imported. Importing it anywhere else can create a
// second copy in the production build, and plugins registered on one copy do
// not exist on the other.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
ScrollTrigger.config({ ignoreMobileResize: true });

// Set in <head> before first paint: JavaScript is on and motion is welcome.
export const moving = () => typeof document !== "undefined" && document.documentElement.hasAttribute("data-motion");

export { gsap, ScrollTrigger, SplitText, useGSAP };
