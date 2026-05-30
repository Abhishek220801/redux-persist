import { Button, Card, Form, Input, InputNumber } from 'antd'
import { ArrowRightOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router';
import { useStudent } from '../zustand';

function Home() {
  const navigate = useNavigate();
  const {setStudents} = useStudent((state) => state);

  const handleStudent = (values: any) => {
    values.id = Date.now();
    setStudents(values);
    navigate("/students");
  }

  return (
    <div className='bg-gray-200 flex items-center justify-center h-screen'>
      <Card className='w-1/2 text-xl' hoverable title={<h1>Add a new student</h1>}>
        <Form layout='vertical' onFinish={handleStudent}>
          <Form.Item name='fullname' label='Student`s Name' rules={[{required: true}]}>
            <Input size='large' placeholder='Enter student name' />
          </Form.Item>

          <Form.Item name='email' label='Email' rules={[{required: true, type: 'email'}]}>
            <Input size='large' placeholder='Enter your email' />
          </Form.Item>

          <Form.Item name='mobile' label='Mobile Number' rules={[{required: true, type: 'number'}]}>
            <InputNumber size='large' placeholder='Enter your mobile number' className='!w-full' />
          </Form.Item>

          <Form.Item name='address' label='Address' rules={[{required: true}]}>
            <Input.TextArea rows={5} size='large' placeholder='Your address goes here' />
          </Form.Item>

          <Form.Item>
            <Button size='large' htmlType='submit' type='primary' danger icon={<ArrowRightOutlined/>}>Add now</Button>
          </Form.Item>

        </Form>
      </Card>
    </div>
  )
}

export default Home
