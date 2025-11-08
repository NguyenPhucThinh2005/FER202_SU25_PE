import React, { useState, useEffect } from 'react'
import {Col, Container, Row, Toast, Table, Image, Form, Button, Alert} from 'react-bootstrap'
import { createLesson } from '../services/lessons.service'
import { useFormik } from 'formik'
import * as Yup from 'yup'
export default function AddLessons() {
    const[show, setShow]=useState(false)
    const formik = useFormik({
        initialValues:{
            lessonTitle: '',
            lessonImage: '',
            estimatedTime: 0,
            level:'',
            isCompleted: false
        },
         validationSchema: Yup.object({
                lessonTitle: Yup.string()
                        .required("Required.")
                        .matches(/\S+\s+\S+/, 'Must contain more than 1 word'),
                lessonImage: Yup.string().required("Required.").url('Must be URL'),
                estimatedTime: Yup.number().integer().typeError("Please enter a valid number"),
                level: Yup.string().required("Required."),
                isCompleted: Yup.boolean().default(false)
            }),
        onSubmit: (values)=>{
            createLesson(values)
            setShow(true)
        }
    })    
    
  return (
    <Container>
        <Row className='mt-2 g-4' >
            <Toast 
            className='position-fixed top-0 end-0 mx-3'        
            onClose={() => setShow(false)} show={show} delay={3000} autohide>
          <Toast.Body>create lesson successfully!</Toast.Body>
        </Toast>
            <Col>
            <Form onSubmit={formik.handleSubmit}>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                <Form.Label>Title</Form.Label>
                <Form.Control type="text" name='lessonTitle'
                value={formik.values.lessonTitle}
                onChange={formik.handleChange}
                />
                {formik.errors.lessonTitle && <Alert variant='warning'>{formik.errors.lessonTitle}</Alert>}
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                <Form.Label>Image URL </Form.Label>
                <Form.Control type="text" name='lessonImage'
                 value={formik.values.lessonImage}
                onChange={formik.handleChange}
                />
                 {formik.errors.lessonImage && <Alert variant='warning'>{formik.errors.lessonImage}</Alert>}

            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                <Form.Label>Time </Form.Label>
                <Form.Control type="number" name='estimatedTime'
                 value={formik.values.estimatedTime}
                onChange={formik.handleChange}
                />
                 {formik.errors.estimatedTime && <Alert variant='warning'>{formik.errors.estimatedTime}</Alert>}

            </Form.Group>
            <Form.Group>
                 <Form.Label>Select Level </Form.Label>
                <Form.Select aria-label="Default select example" name='level'
                 value={formik.values.level}
                onChange={formik.handleChange}
                >
                <option value="N1">N1</option>
                <option value="N2">N2</option>
                <option value="N3">N3</option>
                <option value="N4">N4</option>
                <option value="N5">N5</option>
                </Form.Select>
              {formik.errors.level && <Alert variant='warning'>{formik.errors.level}</Alert>}

            </Form.Group>
            <Form.Group className='mt-2'>
                 <Form.Check // prettier-ignore
                    type="switch"
                    id="custom-switch"
                    label="Completed"
                    name='isCompleted'
                     value={formik.values.isCompleted}
                onChange={formik.handleChange}
                />
            </Form.Group>
            <Form.Group className='mt-2'>
                <Button type='submit' variant='primary'>Submit</Button>
            </Form.Group>
            </Form>
            </Col>
           
        </Row>
    </Container>
  )
}
