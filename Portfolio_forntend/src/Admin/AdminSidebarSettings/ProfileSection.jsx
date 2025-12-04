import React, { useEffect, useRef, useState } from "react";
import profile from "../../img/profile_img.jpg";
import toast from "react-hot-toast";
import { useAppContext } from "../../context/AppContext";

const ProfileSection = () => {
  const VITE_BASE_URL = import.meta.env.VITE_BASE_URL;

  const [profileImg, setProfileImg] = useState(null);
  const [profileName, setProfileName] = useState("");
  const [designation, setDesignation] = useState("");
  const [aboutme, setAboutMe] = useState("");
  const [aboutLink, setAboutLink] = useState("");
  const proflieImgRef = useRef();

  const { axios } = useAppContext();

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const { data } = await axios.get("/api/profile/all");
        if (data.success) {
          const profile = data.profile;
          setProfileName(profile.profileName || "");
          setDesignation(profile.designation || "");
          setAboutMe(profile.aboutme || "");
          setAboutLink(profile.aboutLink || "");
          setProfileImg(
            profile.profileImg
              ? `${VITE_BASE_URL}/uploads/profile/${profile.profileImg}`
              : profileImg
          );
        }
      } catch (error) {
        toast.error(error.message);
      }
    };

    fetchProfileData();
  }, []);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setProfileImg(URL.createObjectURL(file));
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("profileName", profileName);
    formData.append("designation", designation);
    formData.append("aboutme", aboutme);
    formData.append("aboutLink", aboutLink);

    if (proflieImgRef.current?.files?.[0]) {
      formData.append("profileImg", proflieImgRef.current.files[0]);
    }

    const { data } = await axios.put("/api/profile/update=profile", formData);

    const updated = data.profile;

    setProfileName(updated.profileName);
    setDesignation(updated.designation);
    setAboutMe(updated.aboutme);
    setAboutLink(updated.aboutLink);
    setProfileImg(
      updated.profileImg
        ? `${VITE_BASE_URL}/uploads/profile/${updated.profileImg}`
        : profileImg
    );
    toast.success(data.message);

    try {
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <section className="admin_section">
      <form className="aboutAdminContainer" onSubmit={handleUpdateProfile}>
        <div className="aboutRow">
          <label className="aboutLabel"> Profile Image </label>

          <div
            className="aboutUploadBox"
            onClick={() => proflieImgRef.current.click()}
          >
            <img src={profileImg} alt="" className="aboutUploadPreview" />
            <input
              type="file"
              hidden
              ref={proflieImgRef}
              onChange={handleImage}
            />
          </div>
        </div>

        <div className="aboutRow">
          <label className="aboutLabel">Profile Name</label>
          <input
            className="aboutInput"
            value={profileName}
            onChange={(e) => setProfileName(e.target.value)}
          />
        </div>

        <div className="aboutRow">
          <label className="aboutLabel">Designation</label>
          <input
            className="aboutInput"
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
          />
        </div>

        <div className="aboutRow">
          <label className="aboutLabel">About Me Button</label>
          <input
            className="aboutInput"
            value={aboutme}
            onChange={(e) => setAboutMe(e.target.value)}
          />
        </div>

        <div className="aboutRow">
          <label className="aboutLabel">About Me Button Link</label>
          <input
            className="aboutInput"
            value={aboutLink}
            onChange={(e) => setAboutLink(e.target.value)}
          />
        </div>

        <button className="aboutSaveBtn">Save Profile</button>
      </form>
    </section>
  );
};

export default ProfileSection;
