import { useState } from 'react'
import './styles.css'
import { Generalinfo } from './components/GeneralInfo'
import { SuccessPage } from './components/success';
import { Education } from './components/education';
import { Experience } from './components/experience';


function App() {
  const [info, setInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    school: '',
    major: '',
    degree: '',
    dateStartEdu: '',
    dateEndEdu: '',
    company: '',
    position: '',
    duties: '',
    dateStart: '',
    dateEnd: '',

  });
  const [submit, setSubmit] = useState(false);
  const [edit, setEdit] = useState(false);

  return (
    <>
      {submit && !edit ? (
        <SuccessPage info={info}
          onSubmit={() => {
            setEdit(true);
            setSubmit(false);
          }} />
      ) : (
        <div>
          <Generalinfo
            info={info}
            setInfo={setInfo}
            onSubmit={() => {
              setSubmit(true);
              setEdit(false);
            }
            }
          />
          <Education
            info={info}
            setInfo={setInfo}
            onSubmit={() => {
              setSubmit(true);
              setEdit(false);
            }}
          />
          <Experience
            info={info}
            setInfo={setInfo}
            onSubmit={() => {
              setSubmit(true);
              setEdit(false);
            }}

          />
        </div>
      )}


    </>
  );
}

export default App
