import { Form, Input, Button, Typography, Card } from 'antd';
const { Title } = Typography;

function Login() {
  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f0f2f5',
      }}
    >
      <Card style={{ width: 400, padding: '2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <Title level={3}>Login account</Title>
        </div>

        <Form layout="vertical">
          <Form.Item label="Email">
            <Input placeholder="name@company.com" />
          </Form.Item>

          <Form.Item label="Password">
            <Input.Password placeholder="........" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" block>
              Login an account
            </Button>
          </Form.Item>
        </Form>

        <div style={{ textAlign: 'center' }}>
          <span>Already have an account? </span>
          <a href="/register">Register here</a>
        </div>
      </Card>
    </div>
  );
}

export default Login;
