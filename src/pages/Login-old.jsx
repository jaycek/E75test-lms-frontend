import React, { useState } from 'react'
import {Button,Form,Card,Container,Row,Col, FormControl} from 'react-bootstrap'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')
    const [errorMessage,setErrorMessage] = useState('')
  
    const navigate = useNavigate()
   
    //handleSubmit
    
    //API call

    const handleSubmit = async (e)=>{
            e.preventDefault()
            setErrorMessage('');
          
            //client side validations
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
            setErrorMessage('Please enter a valid email');
         
            return;
            }
            if (password.length < 8) {
            setErrorMessage('Password must be at least 8 characters');
         
            return;
            }
            //data to pass to API
            const data={
                email:email,
                password:password
            }
            //API call
            try {
                const response = await axios.post("http://localhost:3000/users/login",data, { withCredentials: true })
                alert("Login success")
                // navigate('/users')

            } catch (error) {
                setErrorMessage(
                    error.response?.data?.message || 'Login failed. Please try again.'
                  );
                console.log(error)
            }
           
    }

  return (
    <Container className='d-flex justify-content-center align-items-center min-vh-100'>
        <Row>
            <Col>
                <Card className='shadow-lg p-4 rounded-3' style={{width:'22rem'}}>
                    <Card.Body>
                        <h3 className='text-center mb-4'>Login</h3>
                        {
                            errorMessage && (<div className='alert alert-danger' role="alert">{errorMessage} </div>)
                        }
                        <Form onSubmit={handleSubmit}>
                            <Form.Group className="mb-3"              controlId='formBasicEmail'>
                                <Form.Label>Email address:</Form.Label>
                                <FormControl 
                                type='email'
                                placeholder='Enter email'
                                value={email}
                                onChange={(e)=>setEmail(e.target.value)}
                               
                               />

                            </Form.Group>

                            <Form.Group className="mb-3"              controlId='formBasicPassword'>
                                <Form.Label>Password:</Form.Label>
                                <FormControl 
                                type='password'
                                placeholder='Enter password'
                                value={password}
                                onChange={(e)=>setPassword(e.target.value)}
                               
                               />

                            </Form.Group>

                            <Button
                  variant="primary"
                  type="submit"
                  className="w-100"
                 
                >
                 Login
                </Button>

                        </Form>
                    </Card.Body>
                </Card>

            </Col>
        </Row>

    </Container>
  )
}

export default Login