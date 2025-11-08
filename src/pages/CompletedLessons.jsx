import React, { useState, useEffect } from 'react'
import {Col, Container, Row, Card, Table, Image} from 'react-bootstrap'
import { getCompletedLessons } from '../services/lessons.service'
import { useNavigate } from 'react-router'
export default function CompletedLessons() {
    const navigation = useNavigate()
    const[lessons,setLesson]=useState([])
    useEffect(() => {
     fetAllLessons()
    }, [])

    const fetAllLessons = async () => {
      const lessonsData =  await getCompletedLessons()
      const sortLessons = await lessonsData.data.sort((a,b)=> b.id-a.id)
      setLesson(sortLessons)
    }
  return (
    <Container>
        <Row className='mt-2 g-4' >
            <Col>
            <Table>
                <thead>
                    <tr>
                        <td>Image</td>
                        <td>Title</td>
                        <td>Time</td>
                        <td>Level</td>
                        <td>Actions</td>
                    </tr>
                </thead>
                <tbody>
                     {lessons.map((l)=>(
                    <tr key={l.id}>
                        <td><Image src={l.lessonImage} rounded style={{ width: 80}}/></td>
                        <td onClick={()=> navigation(`/se123456/lessons/${l.id}`)}>{l.lessonTitle}</td>
                        <td>{l.estimatedTime}</td>
                        <td>{l.level}</td>
                        <td>Edit | Delete</td>
                    </tr>
                    ))}

                </tbody>
            </Table>
            </Col>
           
        </Row>
    </Container>
  )
}
