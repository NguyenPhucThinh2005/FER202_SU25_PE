import React, { useState, useEffect } from 'react'
import {Col, Container, Row, Card} from 'react-bootstrap'
import { getLessons } from '../services/lessons.service'
import { useNavigate } from 'react-router'
export default function Home() {
    const navigation = useNavigate()
    const[lessons,setLesson]=useState([])
    useEffect(() => {
     fetAllLessons()
    }, [])

    const fetAllLessons = async () => {
      const lessonsData =  await getLessons()
      const filter = await lessonsData.data.filter(l=> !l.isCompleted)
      setLesson(filter)
    }
  return (
    <Container>
        <Row className='mt-2 g-4' >
            {lessons.map((l)=>(
                 <Col md={3} key={l.id}>
            <Card className='h-100'>
      <Card.Img variant="top" src={l.lessonImage} style={{ height: 200, objectFit:'cover'}}
      onClick={()=> navigation(`/se123456/lessons/${l.id}`) }
      />
      <Card.Body>
        <Card.Title>{l.lessonTitle}</Card.Title>
        <Card.Text>
          Time: {l.estimatedTime}
        </Card.Text>
        <Card.Text>
          Level: {l.level}
        </Card.Text>
      </Card.Body>
    </Card>
            </Col>

            ))}
           
        </Row>
    </Container>
  )
}
