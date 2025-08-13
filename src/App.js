import logo from './logo.svg';
import './App.css';
import Header from './Header';
import Footer from './Footer';
import "bootstrap/dist/css/bootstrap.css"
import "bootstrap/dist/js/bootstrap"
import { Container, Row, Col, Card, Nav, Button } from 'react-bootstrap';

function App() {
  return (
    <div className="App">
      <Header email="piyush@gmail.com"></Header>
      <Container fluid className='mx=0'>
        <Container>
        <Row>
          <Col className="text-center"><h1>Our Courses</h1></Col>
        </Row>
        <Row className='flex'>
            <Col lg='4' md="6" className="mb-3">
            <Card>            
              
      <Card.Img variant="top" src="holder.js/100px180" />
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
            </Col>
            <Col lg='4' md="6" className="mb-3">
            <Card>            
              
      <Card.Img variant="top" src="holder.js/100px180" />
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
              
            </Col>
            <Col lg='4' md="6" className="mb-3">
            <Card>           
              
      <Card.Img variant="top" src="holder.js/100px180" />
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
              </Col>
            <Col lg='4' md="6" className="mb-3">
            <Card>            
              
      <Card.Img variant="top" src="holder.js/100px180" />
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
            </Col>
          </Row>
          </Container>
        </Container>
      

      
    </div>
  );
}

export default App;

