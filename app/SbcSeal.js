import { SBC_SEAL_SCRIPT, SBC_SEAL_TOKEN } from "@/lib/sbc-certificate";

// ختم «متجر موثّق» من المركز السعودي للأعمال: يُدرج في HTML كما في تعليماتهم
export default function SbcSeal() {
  return (
    <>
      <div className="sbc-verify-seal" data-token={SBC_SEAL_TOKEN} data-position="bottom-left"></div>
      <script src={SBC_SEAL_SCRIPT} async />
    </>
  );
}
