import FormWrapper from "../../components/formWrapper/FormWrapper";
import { image } from "../../assets/image";

function Verification() {
  return (
    <div>
      <FormWrapper
        logoImage={image.Logo}
        formImage={image.twoFactor}
        authImg={image.authSign}
      />
    </div>
  );
}

export default Verification;
