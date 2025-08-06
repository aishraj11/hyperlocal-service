import React, { useEffect, useState } from "react";
import { auth, db, storage } from "../firebaseConfig";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { updateProfile } from "firebase/auth";

const ProfilePage = ({ user }) => {
  const [profile, setProfile] = useState({
    name: "",
    phone: "",
    address: "",
    photoURL: ""
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) fetchProfile(user.uid);
  }, [user]);

  const fetchProfile = async (uid) => {
    const docRef = doc(db, "profiles", uid);
    const snapshot = await getDoc(docRef);
    if (snapshot.exists()) {
      setProfile(snapshot.data());
    } else {
      const defaultProfile = {
        name: user.displayName || "",
        phone: "",
        address: "",
        photoURL: user.photoURL || ""
      };
      await setDoc(docRef, defaultProfile);
      setProfile(defaultProfile);
    }
  };

  const handleImageUpload = async () => {
    if (!image) return profile.photoURL;
    const imageRef = ref(storage, `profileImages/${user.uid}`);
    await uploadBytes(imageRef, image);
    const url = await getDownloadURL(imageRef);
    return url;
  };

  const handleSave = async () => {
    setLoading(true);
    const photoURL = await handleImageUpload();
    const profileData = { ...profile, photoURL };

    // Update Firestore
    await setDoc(doc(db, "profiles", user.uid), profileData);

    // Update Firebase Auth (display name & photo)
    await updateProfile(user, {
      displayName: profileData.name,
      photoURL: profileData.photoURL
    });

    setProfile(profileData);
    setLoading(false);
    alert("Profile updated successfully!");
  };

  if (!user)
    return <div className="text-center mt-10">Please login to view profile</div>;

  return (
    <div className="flex justify-center items-center py-10 bg-gray-50">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-lg">
        <h2 className="text-2xl font-bold text-center mb-6 text-green-600">
          My Profile
        </h2>

        <div className="flex flex-col items-center">
          <img
            src={
  profile.photoURL ||
  "https://cdn-icons-png.flaticon.com/512/149/149071.png"
}

            alt="Profile"
            className="w-32 h-32 rounded-full object-cover border"
          />
          <input
            type="file"
            className="mt-4"
            onChange={(e) => setImage(e.target.files[0])}
          />
        </div>

        <div className="mt-6 space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full px-4 py-2 border rounded-lg"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
          />
          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full px-4 py-2 border rounded-lg"
            value={profile.phone}
            onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
          />
          <textarea
            placeholder="Address"
            className="w-full px-4 py-2 border rounded-lg"
            value={profile.address}
            onChange={(e) => setProfile({ ...profile, address: e.target.value })}
          ></textarea>
        </div>

        <button
          onClick={handleSave}
          disabled={loading}
          className="mt-6 w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600"
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
};

export default ProfilePage;
