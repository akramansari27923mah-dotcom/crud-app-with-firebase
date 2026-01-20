/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react"
import 'remixicon/fonts/remixicon.css'
import swal from 'sweetalert2'
import firebaseConfigApp from "./lib/firebase.config"
import { getFirestore, addDoc, collection, getDocs, doc, deleteDoc, updateDoc } from "firebase/firestore"


const db = getFirestore(firebaseConfigApp)
const App = () => {

  const modle = {
    fullname: '',
    salary: '',
    date: ''
  }
  const [employe, setEmploye] = useState(modle)
  const [isEmpty, setIsEmpty] = useState(false)
  const [createEmp, setCreateEmp] = useState([])
  const [edit, setEdit] = useState(null)

  const handelInputs = (e) => {
    const input = e.target
    const value = input.value
    const key = input.name
    setEmploye({
      ...employe,
      [key]: value
    })
  }

  const addEmploye = async (e) => {
    try {
      e.preventDefault()
      await addDoc(collection(db, 'employess'), employe)
      new swal({
        icon: 'success',
        title: 'created employe',
      })
    }
    catch (err) {
      new swal({
        icon: 'error',
        title: 'failed !',
        text: err.message
      })
    }
    finally {
      setEmploye(modle)
    }
  }

  useEffect(() => {
    const req = async () => {

      const snapshot = await getDocs(collection(db, 'employess'))
      setIsEmpty(snapshot.empty)
      let create = []

      snapshot.forEach((docs) => {
        const document = docs.data()
        document.uid = docs.id
        create.push(document)
      })
      setCreateEmp(create)
    }

    req()
  }, [isEmpty, createEmp])


  // delete funtionality
  const deleteEmploye = async (id) => {
    const ref = doc(db, 'employess', id)
    await deleteDoc(ref)
  }

  // edit funtionality
  const editEmploye = (item) => {
    console.log(item);
    setEdit(item)
    setEmploye(item)
  }

  const saveEmploye = async (e) => {
    e.preventDefault()
    const ref = doc(db, 'employess', edit.uid)
    await updateDoc(ref, employe)
    setEdit(null)
    setEmploye(modle)
  }
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-center">Akram Coding</h1>
      <div className="flex md:flex-row flex-col md:items-start items-center gap-20 md:p-10">
        <div className="md:w-80 w-full">
          <form className="flex flex-col gap-y-5" onSubmit={edit ? saveEmploye : addEmploye}>

            <div className="flex flex-col gap-1">
              <lable className='font-semibold'>Employ name</lable>
              <input
                required
                onChange={handelInputs}
                type="text"
                placeholder="Enter employ name"
                name="fullname"
                className="p-2 outline-none border border-gray-400 focus:border-black rounded "
                value={employe.fullname}
              />
            </div>

            <div className="flex flex-col gap-1">
              <lable className='font-semibold'>Employe Salary</lable>
              <input
                required
                onChange={handelInputs}
                type="number"
                placeholder="Salary"
                name="salary"
                className="p-2 outline-none border border-gray-400 focus:border-black rounded "
                value={employe.salary}
              />
            </div>

            <div className="flex flex-col gap-1">
              <lable className='font-semibold'>Date</lable>
              <input
                required
                onChange={handelInputs}
                type="date"
                name="date"
                className="p-2 outline-none border border-gray-400 focus:border-black rounded "
                value={employe.date}
              />
            </div>

            {
              edit === null ?
                <button title="Create" className="bg-green-600 text-white rounded w-fit py-2 px-5 cursor-pointer">Create</button>
                :
                <button title="Save" className="bg-rose-600 text-white rounded w-fit py-2 px-5 cursor-pointer">Save</button>
            }
          </form>
        </div>

        <div className="flex-1">
          {
            isEmpty &&
            <div className="flex justify-center">
              <i className="ri-checkbox-blank-line"></i>
              Empty
            </div>
          }

          {
            !isEmpty &&
            <>
              <h1 className="text-center text-2xl font-semibold mb-2">Employess</h1>

              <table className="w-full text-sm md:text-lg">

                <thead className="text-white">
                  <tr className="bg-indigo-500">
                    <th className="p-2">s/No</th>
                    <th>Name</th>
                    <th>Salary</th>
                    <th className="text-nowrap">Joining Date</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {
                    createEmp.map((item, index) => (
                      <tr className="text-center bg-gray-200 border-b border-gray-500" key={item.uid}>
                        <td className="p-3 border-r">{index + 1}</td>
                        <td className="capitalize text-nowrap border-r p-2">{item.fullname}</td>
                        <td className="border-r p-2">₹{Number(item.salary).toLocaleString('en-IN')}</td>
                        <td className="border-r">{item.date}</td>
                        <td>
                          <div className="flex md:gap-2 gap-1 justify-center items-center p-1">
                            <i title="Edit" className="ri-edit-box-line cursor-pointer bg-green-400 text-white py-1 px-2 rounded-full md:text-base text-[10px]" onClick={() => editEmploye(item)}></i>

                            <i title="Delete" className="ri-delete-bin-2-fill cursor-pointer bg-rose-600 text-white py-1 px-2 rounded-full md:text-base text-[10px]" onClick={() => deleteEmploye(item.uid)}></i>
                          </div>
                        </td>
                      </tr>
                    ))
                  }
                </tbody>
              </table>
            </>
          }
        </div>

      </div>
    </div >
  )
}
export default App