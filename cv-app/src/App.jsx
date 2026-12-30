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
    date: '',

  });
  const [submit, setSubmit] = useState(false);

  return (
    <>
      {submit ? (
        <SuccessPage info={info} />
      ) : (
        <div>
          <Generalinfo
            info={info}
            setInfo={setInfo}
            onSubmit={() => setSubmit(true)}
          />
          <Education
            info={info}
            setInfo={setInfo}
            onSubmit={() => setSubmit(true)}
          />
          <Experience
            info={info}
            setInfo={setInfo}
            onSubmit={() => setSubmit(true)}
          />
        </div>
      )}
    </>
  );
}

export default App
