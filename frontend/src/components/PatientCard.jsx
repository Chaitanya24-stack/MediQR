function PatientCard({ patient }) {
  return (
    <div className="card shadow">

      <div className="card-header bg-primary text-white">
        <h4>Patient Details</h4>
      </div>

      <div className="card-body">

        <div className="row">

          <div className="col-md-6">
            <p><strong>Name:</strong> {patient.user?.name}</p>
            <p><strong>Age:</strong> {patient.age}</p>
            <p><strong>Gender:</strong> {patient.gender}</p>
            <p><strong>Blood Group:</strong> {patient.bloodGroup}</p>
          </div>

          <div className="col-md-6">
            <p><strong>Phone:</strong> {patient.phone}</p>
            <p><strong>Address:</strong> {patient.address}</p>
            <p><strong>Emergency Contact:</strong> {patient.emergencyContact}</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default PatientCard;