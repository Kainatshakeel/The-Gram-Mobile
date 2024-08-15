import { image } from "../../assets/image";
import { Row, Col } from "antd";
// import SignupForm from "../../components/form/SignupForm";
import GeneralForm from "../../components/form/GeneralForm";

function Login() {
  return (
    <Row className="p-14">
      <Col span={12}>
        <div className="w-[8vw]">
          <img src={image.Logo} alt="" />
        </div>
        <img src={image.SignImg} alt="" />
      </Col>
      <Col span={12}>
        {/* <SignupForm Login="Login" /> */}
        <GeneralForm isLogin={true} />
      </Col>
    </Row>
  );
}

export default Login;
