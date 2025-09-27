import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom'; // <-- Import Link
import '../css/Home.css';

function Home() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('http://localhost:10000/')
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(err => console.error('Error fetching backend:', err));
  }, []);

  // Only first 6 diseases
  const diseases = [
    {
      title: 'Diabetes Mellitus',
      desc: 'A chronic condition where the body cannot properly regulate blood sugar levels due to insufficient insulin production or poor insulin response.'
    },
    {
      title: 'Hypertension (High Blood Pressure)',
      desc: 'A condition where the force of blood against artery walls is consistently too high, increasing risk of heart disease and stroke.'
    },
    {
      title: 'Asthma',
      desc: 'A respiratory disease causing inflammation and narrowing of airways, leading to wheezing, coughing, and difficulty breathing.'
    },
    {
      title: 'Tuberculosis (TB)',
      desc: 'An infectious disease caused by Mycobacterium tuberculosis, primarily affecting the lungs but can spread to other organs.'
    },
    {
      title: 'Malaria',
      desc: 'A mosquito-borne infectious disease caused by Plasmodium parasites, leading to fever, chills, and anemia.'
    },
    {
      title: 'Hepatitis B',
      desc: 'A viral infection of the liver that can cause both acute and chronic disease, potentially leading to liver failure or cancer.'
    }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <h1>Welcome to HealthCare Assist</h1>
        <p>Your quick guide to symptoms and cures</p>
        <p className="backend-msg">{message}</p>
      </section>

      {/* Intro Text */}
      <section className="intro-text">
        <p>Explore some common diseases, their symptoms, and possible cures below.</p>
      </section>

      {/* Diseases Section */}
      <section className="disease-container">
        {diseases.map((disease, index) => (
          <div className="disease-card" key={index}>
            <div className="image-wrapper">
              <img
                src="https://media.istockphoto.com/id/1221439173/vector/sick-boy-sleep-in-bed-with-a-teddy-bear-and-feel-so-bad-with-fever-cartoon-vector.jpg?s=612x612&w=0&k=20&c=V2HOa9m1ajfjE4cODTOVoz2YArkGSVZXK9AYnT9vgVk="
                alt="Disease illustration"
              />
            </div>
            <div className="card-content">
              <h3>{disease.title}</h3>
              <p>{disease.desc}</p>
              {/* Button navigates to /about */}
              <Link to="/about">
                <button className="btn">See Cure</button>
              </Link>
            </div>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 HealthCare Assist | Created by Harsh Bhaiya</p>
        <p>This website helps you understand symptoms and possible cures quickly.</p>
      </footer>
    </div>
  );
}

export default Home;
