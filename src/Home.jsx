import React, { useEffect, useState } from 'react'
import { addFormAPI, deleteFormAPI, editFormAPI, getFormAPI } from './Serivces/allAPI'
import { Typography } from '@mui/material'
import { Table } from 'react-bootstrap'
import "./App.css"

const Home = () => {

  const [formData, setFormData] = useState({
    fullName: "",
    age: "",
    courseName: "",
    email: ""
  })

  const [getData, setGetData] = useState([])

  const [isEdit,setIsEdit]=useState(false)

    const [editId,setEditid]=useState(null)

  useEffect(() => {
    getFormData()
  }, [])

  const getFormData = async () => {
    try {
      const apiResponse = await getFormAPI()
      if (apiResponse.status === 200) {
        setGetData(apiResponse.data)
      } else {
        alert("Something went wrong getting data")
      }
    } catch (error) {
      console.log(error)
      alert("Something went wrong fetching data")
    }
  }

  const finishClick = async () => {
    try {
      const apiResponse = await addFormAPI(formData)
      if (apiResponse.status === 201) {
        alert("Successfully added!")
        getFormData() 
        setFormData({
          fullName: "",
          age: "",
          courseName: "",
          email: ""
        }) 
      } else {
        alert("Something went wrong while adding")
      }
    } catch (error) {
      console.log(error)
      alert("Something went wrong adding data")
    }
  }

  const onDeleteClick = async (id) => {
    try {
      const apiResponse = await deleteFormAPI(id)
      if (apiResponse.status === 200) {
        alert("Successfully deleted")
        getFormData()
      } else {
        alert("Error deleting data")
      }
    } catch (error) {
      console.log(error)
      alert("Something went wrong while deleting")
    }
  }

 const editFn = async () => {
  try {
    let reqBody = {
      fullName: formData.fullName,
      age: formData.age,
      courseName: formData.courseName,
      email: formData.email
    }

    let apiResponse = await editFormAPI(editId, reqBody)

    if (apiResponse.status === 200) {
      alert("Successfully edited")
      getFormData()
      setIsEdit(false)
      setEditid(null)
      setFormData({
        fullName: "",
        age: "",
        courseName: "",
        email: ""
      })
    } else {
      alert("Something went wrong")
    }
  } catch (error) {
    console.log(error)
    alert("Something went wrong while editing")
  }
}


    const editClick = (editData) => {
  setFormData({
    fullName: editData.fullName ,
    age: editData.age ,
    courseName: editData.courseName ,
    email: editData.email 
  })
  setEditid(editData.id)
  setIsEdit(true)
  
}


  return (
    <>
      <div className='row  m-5 d-flex justify-content-center align-items-center'>
        <div className='col-4 m-5 '>
          <input className="form-control mb-3"
          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
          value={formData.fullName}
          placeholder='Enter your name'
        />
        <input className="form-control mb-3"
          onChange={(e) => setFormData({ ...formData, age: e.target.value })}
          value={formData.age}
          placeholder='Enter your age'
        />
        <input className="form-control mb-3"
          onChange={(e) => setFormData({ ...formData, courseName: e.target.value })}
          value={formData.courseName}
          placeholder='Enter your course name'
        />
        <input className="form-control mb-3"
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          value={formData.email}
          placeholder='Enter your email'
        />
        {
          isEdit?<button onClick={editFn } className='btn btn-primary'>edit form</button>:
          <button onClick={finishClick} className='btn btn-primary'>
          Submit
        </button>
        }
        
        </div>
        
      </div>

      <Typography variant='h3' className='text-center mt-4'>
        Get Data
      </Typography>

      {getData.length > 0 ? (
        <Table striped bordered hover className='container'>
          <thead>
            <tr>
              <th>#</th>
              <th>Full Name</th>
              <th>Age</th>
              <th>Course</th>
              <th>Email</th>
              <th>Option</th>
            </tr>
          </thead>
          <tbody>
            {getData.map((eachData, index) => (
              <tr key={eachData.id}>
                <td>{index + 1}</td>
                <td>{eachData.fullName}</td>
                <td>{eachData.age}</td>
                <td>{eachData.courseName}</td>
                <td>{eachData.email}</td>
                <td>
                  <button  onClick={()=>editClick(eachData)} className='btn btn-dark btn-sm'
                    >
                    Edit
                  </button>
                  <button className='btn btn-danger btn-sm'
                    onClick={() => onDeleteClick(eachData.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <Typography className='text-center'>No data is added</Typography>
      )}
    </>
  )
}

export default Home

