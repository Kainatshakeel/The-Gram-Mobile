import { Row, Col } from "antd";
import { image } from "../../assets/image";
import ForgetForm from "../../components/form/ForgetForm";

function Forget() {
  return (
    <div>
      <Row className="p-14">
        <Col span={12}>
          <div className="w-[8vw]">
            <img src={image.Logo} alt="" />
          </div>
          <div>
            <ForgetForm />
          </div>
        </Col>
        <Col span={12}>
          <img src={image.Forgotpassword} alt="" />
        </Col>
      </Row>
    </div>
  );
}

export default Forget;
