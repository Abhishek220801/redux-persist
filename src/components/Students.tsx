import { Button, Table } from "antd";
import { useStudent } from "../zustand"
import { ArrowLeftOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router";

const Students = () => {
  const {students} = useStudent((state) => state);
  const navigate = useNavigate();

  const columns = [
    {
      title: 'Fullname',
      dataIndex: 'fullname',
      key: 'fullname'
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email'
    },
    {
      title: 'Mobile',
      dataIndex: 'mobile',
      key: 'mobile'
    },
    {
      title: 'Address',
      dataIndex: 'address',
      key: 'address'
    },
  ]

  return (
    <div className="py-16 w-7/12 mx-auto">
      <Button icon={<ArrowLeftOutlined/>} size="large" onClick={() => navigate(-1)}></Button>
      <Table
        columns={columns}
        dataSource={students}
      />
    </div>
  )
}

export default Students
