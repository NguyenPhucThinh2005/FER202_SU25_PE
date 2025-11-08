import React, { useState, useEffect } from 'react'
import {Col, Container, Row, Image, ListGroup, Badge} from 'react-bootstrap'
import { getLesson } from '../services/lessons.service'
import { useParams } from 'react-router'
export default function Detail() {
    const[lessons,setLesson]=useState([])
    const {id}= useParams()
    useEffect(() => {
     fetAllLessons()
    }, [])

    const fetAllLessons = async () => {
      const lessonsData =  await getLesson(id)
      setLesson(lessonsData.data)
    }
  return (
    <Container>
        <Row className='mt-2 g-4' >
                <Col md={3}>
                <Image src={lessons.lessonImage}/>
                </Col>
                <Col md={9}>
                <ListGroup variant="flush">
                <ListGroup.Item><h3>{lessons.lessonTitle}</h3></ListGroup.Item>
                <ListGroup.Item>Time: {lessons.estimatedTime ? lessons.estimatedTime.toLocaleString() : 'N/A'}</ListGroup.Item>
                <ListGroup.Item>Level: {lessons.level}</ListGroup.Item>
                <ListGroup.Item>Complete:  
                    {lessons.iscompleted ?  <Badge bg="success">Complete</Badge> :  <Badge bg="warning">Not yet</Badge> }
                </ListGroup.Item>
                </ListGroup>
                </Col>
        </Row>
    </Container>
  )
}
