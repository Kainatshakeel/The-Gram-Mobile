import { Button, Form, Row } from "antd";
import { image } from "../../assets/image";
const Splash = () => {
  return (
    <div>
      <Row className="p-14">
        {/* <Col span={12}> */}
        <div className="w-[8vw]">
          <img src={image.Logo} alt="" />
        </div>
        {/* </Col> */}
        <div className="flex justify-center w-full">
          <img src={image.splash} alt="" />
        </div>
        <Form.Item className=" form_button flex justify-center w-full">
          <Button
            shape="round"
            htmlType="submit"
            className=" font-plus w-80 bg-primary text-white p-5"
          >
            Get Started
          </Button>
        </Form.Item>
      </Row>
    </div>
  );
};

export default Splash;
