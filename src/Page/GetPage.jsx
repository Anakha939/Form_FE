import React, { useEffect, useState } from 'react'
import { getFormAPI } from '../Serivces/allAPI'
import { Typography } from '@mui/material'
import { Table } from 'react-bootstrap'   

const GetPage = () => {
  const [getData, setGetData] = useState([])

  useEffect(() => {
    getFormData()
  }, [])

  const getFormData = async () => {
    try {
      let apiResponse = await getFormAPI()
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

  return (
    <>
      <Typography variant='h3' className='text-center'>Get Data</Typography>
      {getData && getData.length > 0 ? (
        <div>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>#</th>
                <th>Full Name</th>
                <th>Age</th>
                <th>Course</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {getData.map((eachData, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{eachData.fullName}</td>
                  <td>{eachData.age}</td>
                  <td>{eachData.courseName}</td>
                  <td>{eachData.email}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      ) : (
        <Typography>No data is added</Typography>
      )}
    </>
  )
}

export default GetPage