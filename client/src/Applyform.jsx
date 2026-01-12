import { useState } from "react";

const ApplyForm = ({ job, goBack }) => {
  // dummy logged-in user data (later JWT se aayega)
  const [formData, setFormData] = useState({
    name: "Raghav Rohilla",
    email: "test@gmail.com",
    mobile: "8059020807",
    resume: null,
  });

  const handleChange = (e) => {
    if (e.target.name === "resume") {
      setFormData({ ...formData, resume: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Applied Job:", job.title);
    console.log("Form Data:", formData);

    alert("Application submitted successfully 🎉");
    goBack();
  };

  return (
    <div className="apply-form">
      <h3>Apply for {job.title}</h3>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={formData.name}
          disabled
        />

        <input
          type="email"
          name="email"
          value={formData.email}
          disabled
        />

        <input
          type="text"
          name="mobile"
          value={formData.mobile}
          disabled
        />

        <input
          type="file"
          name="resume"
          onChange={handleChange}
          required
        />

        <div className="form-buttons">
          <button type="submit">Submit</button>
          <button type="button" onClick={goBack}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ApplyForm;
