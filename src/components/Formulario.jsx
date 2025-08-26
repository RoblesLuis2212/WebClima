import React from "react";
import Button from "react-bootstrap/Button";
import { Form, Row, Col } from "react-bootstrap";

const Formulario = () => {
  return (
    <>
      <Form>
        <Row>
          <Col sm={4} md={12}>
            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label className="text-white">Ubicación</Form.Label>
              <Form.Control type="text" placeholder="ingrese una ubicacion" />
              <Form.Text className="text-muted">
                We'll never share your email with anyone else.
              </Form.Text>
            </Form.Group>
          </Col>
          <Col sm={4} md={12}>
            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label className="text-white">País</Form.Label>
              <Form.Control type="text" placeholder="ingrese un pais" />
              <Form.Text className="text-muted">
                We'll never share your email with anyone else.
              </Form.Text>
            </Form.Group>
          </Col>
          <Button variant="primary" type="submit">
            consultar
          </Button>
        </Row>
      </Form>
    </>
  );
};

export default Formulario;
