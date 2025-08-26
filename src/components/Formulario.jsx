import React, { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import { Form, Row, Col } from "react-bootstrap";
import { useForm } from "react-hook-form";

const Formulario = ({ onBuscar }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const postValidaciones = (data) => {
    onBuscar(data.ubicacion, data.pais);
    console.log(data);
  };
  return (
    <>
      <Form onSubmit={handleSubmit(postValidaciones)}>
        <Row>
          <Col sm={4} md={12}>
            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label className="text-white">Ubicación</Form.Label>
              <Form.Control
                type="text"
                placeholder="ingrese una ubicacion"
                {...register("ubicacion", {
                  required: "el campo ubicacion es obligatorio",
                  minLength: {
                    value: 2,
                    message:
                      "el campo ubicacion debe contener minimo 2 caracteres",
                  },
                })}
              />
              <Form.Text className="text-danger">
                {errors.ubicacion?.message}
              </Form.Text>
            </Form.Group>
          </Col>
          <Col sm={4} md={12}>
            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label className="text-white">País</Form.Label>
              <Form.Control
                type="text"
                placeholder="ingrese un pais"
                {...register("pais", {
                  required: "el campo pais es obligatorio",
                  minLength: {
                    value: 2,
                    message:
                      "el campo pais debe contener al menos 2 caracteres",
                  },
                })}
              />
              <Form.Text className="text-danger">
                {errors.pais?.message}
              </Form.Text>
            </Form.Group>
          </Col>
          <Button variant="primary" type="submit" className="mb-3 buttonForm">
            consultar
          </Button>
        </Row>
      </Form>
    </>
  );
};

export default Formulario;
