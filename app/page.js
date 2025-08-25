// pages/grid-basic.js
import React from "react";
import { Row, Col } from "antd";

const GridBasic = () => {
  return (
    <div style={{ padding: "20px", background: "#f0f2f5", minHeight: "100vh" }}>
      <Row gutter={16}>
        <Col span={6}>
          <div style={{ background: "red", padding: "16px", textAlign: "center" }}>
            Left
          </div>
        </Col>
        <Col span={12}>
          <div style={{ background: "blue", padding: "16px", textAlign: "center" }}>
            Center
          </div>
        </Col>
        <Col span={6}>
          <div style={{ background: "red", padding: "16px", textAlign: "center" }}>
            Right
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default GridBasic;
