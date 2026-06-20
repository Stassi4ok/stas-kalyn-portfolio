import { FileText } from "lucide-react";
import cvFile from "../assets/Stas_Kalyn_CV.pdf";
import "./MyCVButton.css"

export default function MyCVButton() {
  const openCV = () => {
    window.open(cvFile, "_blank");
  };

  return (
    <button onClick={openCV} className="cv-btn">
      <FileText size={20} />
      My CV
    </button>
  );
}