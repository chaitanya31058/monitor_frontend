// src/pages/ExamPage.jsx
import React, { useEffect, useRef, useState } from 'react';
import * as faceapi from 'face-api.js';
import { useNavigate } from 'react-router-dom';

function ExamPage() {
  const videoRef = useRef(null);
  const [warning, setWarning] = useState('');
  const [incidentCount, setIncidentCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const loadModels = async () => {
      await faceapi.nets.tinyFaceDetector.loadFromUri('/models');
      startVideo();
    };
    loadModels();
  }, []);

  const startVideo = () => {
    navigator.mediaDevices.getUserMedia({ video: true })
      .then((stream) => {
        videoRef.current.srcObject = stream;
      })
      .catch(() => {
        alert('Webcam is required!');
        navigate('/');
      });
  };

  useEffect(() => {
    const interval = setInterval(async () => {
      if (!videoRef.current) return;
      const detections = await faceapi.detectAllFaces(
        videoRef.current,
        new faceapi.TinyFaceDetectorOptions()
      );
      if (detections.length === 0) {
        setWarning('❌ No face detected!');
        setIncidentCount((prev) => prev + 1);
      } else if (detections.length > 1) {
        setWarning('⚠️ Multiple faces detected!');
        setIncidentCount((prev) => prev + 1);
      } else {
        setWarning('');
      }
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="text-center fw-bold">Online Exam</h2>
      <p className="text-center text-muted">Webcam is being monitored</p>
      <div className="row justify-content-center">
        <div className="col-md-6 text-center">
          <video ref={videoRef} autoPlay muted width="100%" className="rounded border" />
          {warning && <div className="alert alert-danger mt-3">{warning}</div>}
          <h5 className="text-primary mt-2">Incidents: {incidentCount}</h5>
          <button className="btn btn-outline-success mt-3" onClick={() => alert('Exam Submitted!')}>Submit</button>
        </div>
      </div>
    </div>
  );
}

export default ExamPage;
