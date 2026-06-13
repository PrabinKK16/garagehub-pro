import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { useDropzone } from "react-dropzone";
import { fetchProfile, updateProfile, uploadAvatar } from "@redux/slices/userSlice";
import { changePassword } from "@redux/slices/authSlice";
import { setPageTitle } from "@redux/slices/uiSlice";
import { HiOutlineUser, HiOutlineEnvelope, HiOutlinePhone, HiOutlineMapPin, HiOutlineCamera, HiOutlineLockClosed, HiOutlineEye, HiOutlineEyeSlash } from "react-icons/hi2";

export default function Profile() {
  const dispatch = useDispatch();
  const { profile, isUpdating } = useSelector((s) => s.user);
  const { isLoading } = useSelector((s) => s.auth);
  const { darkMode } = useSelector((s) => s.ui);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [showPw, setShowPw] = useState(false);
  const [showNew, setShowNew] = useState(false);

  const profileForm = useForm();
  const pwForm = useForm();

  useEffect(() => {
    dispatch(setPageTitle("Profile"));
    dispatch(fetchProfile());
  }, [dispatch]);

  useEffect(() => {
    if (profile) { profileForm.reset({ firstName: profile.firstName, lastName: profile.lastName, email: profile.email, phone: profile.phone, address: profile.address, garageLocation: profile.garageLocation }); }
  }, [profile]);

  const onDrop = useCallback(async (files) => {
    const file = files[0];
    if (!file) return;
    setAvatarPreview(URL.createObjectURL(file));
    const formData = new FormData();
    formData.append("avatar", file);
    dispatch(uploadAvatar(formData));
  }, [dispatch]);

  const { getRootProps, getInputProps } = useDropzone({ onDrop, accept: { "image/*": [] }, maxFiles: 1 });

  const onProfileSubmit = (data) => dispatch(updateProfile(data));
  const onPwSubmit = async (data) => {
    const result = await dispatch(changePassword(data));
    if (!result.error) pwForm.reset();
  };

  const card = { background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}` };
  const textPrimary = darkMode ? "#f1f5f9" : "#0f172a";
  const textMuted = darkMode ? "#475569" : "#94a3b8";
  const inp = { background: darkMode ? "#0a0f1e" : "#f8fafc", border: `1.5px solid ${darkMode ? "#1e293b" : "#e2e8f0"}`, color: darkMode ? "#f1f5f9" : "#0f172a", width: "100%", padding: "0.75rem 0.875rem", borderRadius: "0.75rem", fontSize: "0.875rem", outline: "none" };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold tracking-tight" style={{ color: textPrimary }}>Profile</h1>
        <p className="text-sm mt-0.5" style={{ color: textMuted }}>Manage your account information</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="rounded-2xl p-6" style={card}>
        <h2 className="text-sm font-bold mb-5" style={{ color: textPrimary }}>Profile Photo</h2>
        <div className="flex items-center gap-5">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl overflow-hidden flex items-center justify-center text-2xl font-bold text-white" style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)" }}>
              {avatarPreview || profile?.avatar
                ? <img src={avatarPreview || profile?.avatar} alt="Avatar" className="w-full h-full object-cover" />
                : profile?.firstName?.[0] || "U"
              }
            </div>
            <div {...getRootProps()} className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center cursor-pointer" style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)", border: `2px solid ${darkMode ? "#0f172a" : "#ffffff"}` }}>
              <input {...getInputProps()} />
              <HiOutlineCamera className="w-3.5 h-3.5 text-white" />
            </div>
          </div>
          <div>
            <p className="text-sm font-bold" style={{ color: textPrimary }}>{profile?.firstName} {profile?.lastName}</p>
            <p className="text-xs mt-0.5" style={{ color: textMuted }}>{profile?.email}</p>
            <p className="text-xs mt-1" style={{ color: darkMode ? "#334155" : "#cbd5e1" }}>Click camera icon to update photo</p>
          </div>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-2xl p-6" style={card}>
        <h2 className="text-sm font-bold mb-5" style={{ color: textPrimary }}>Personal Information</h2>
        <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {[
              { name: "firstName", label: "First Name", icon: HiOutlineUser },
              { name: "lastName", label: "Last Name", icon: HiOutlineUser },
            ].map((f) => (
              <div key={f.name}>
                <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: textMuted }}>{f.label}</label>
                <div className="relative">
                  <f.icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: darkMode ? "#334155" : "#94a3b8" }} />
                  <input type="text" {...profileForm.register(f.name)} style={{ ...inp, paddingLeft: "2.5rem" }} onFocus={(e) => e.target.style.borderColor = "#2563EB"} onBlur={(e) => e.target.style.borderColor = darkMode ? "#1e293b" : "#e2e8f0"} />
                </div>
              </div>
            ))}
          </div>
          {[
            { name: "email", label: "Email", type: "email", icon: HiOutlineEnvelope },
            { name: "phone", label: "Phone", type: "tel", icon: HiOutlinePhone },
            { name: "address", label: "Address", icon: HiOutlineMapPin },
            { name: "garageLocation", label: "Garage Location", icon: HiOutlineMapPin },
          ].map((f) => (
            <div key={f.name}>
              <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: textMuted }}>{f.label}</label>
              <div className="relative">
                <f.icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: darkMode ? "#334155" : "#94a3b8" }} />
                <input type={f.type || "text"} {...profileForm.register(f.name)} style={{ ...inp, paddingLeft: "2.5rem" }} onFocus={(e) => e.target.style.borderColor = "#2563EB"} onBlur={(e) => e.target.style.borderColor = darkMode ? "#1e293b" : "#e2e8f0"} />
              </div>
            </div>
          ))}
          <button type="submit" disabled={isUpdating} className="px-6 py-3 rounded-xl text-sm font-bold text-white" style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)", opacity: isUpdating ? 0.7 : 1, cursor: isUpdating ? "not-allowed" : "pointer" }}>
            {isUpdating ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="rounded-2xl p-6" style={card}>
        <h2 className="text-sm font-bold mb-5" style={{ color: textPrimary }}>Change Password</h2>
        <form onSubmit={pwForm.handleSubmit(onPwSubmit)} className="space-y-4">
          {[
            { name: "currentPassword", label: "Current Password", show: showPw, toggle: () => setShowPw(!showPw) },
            { name: "newPassword", label: "New Password", show: showNew, toggle: () => setShowNew(!showNew) },
          ].map((f) => (
            <div key={f.name}>
              <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: textMuted }}>{f.label}</label>
              <div className="relative">
                <HiOutlineLockClosed className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: darkMode ? "#334155" : "#94a3b8" }} />
                <input type={f.show ? "text" : "password"} {...pwForm.register(f.name)} style={{ ...inp, paddingLeft: "2.5rem", paddingRight: "2.5rem" }} />
                <button type="button" onClick={f.toggle} className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer" style={{ color: darkMode ? "#334155" : "#94a3b8" }}>
                  {f.show ? <HiOutlineEyeSlash className="w-4 h-4" /> : <HiOutlineEye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          ))}
          <button type="submit" disabled={isLoading} className="px-6 py-3 rounded-xl text-sm font-bold text-white" style={{ background: "linear-gradient(135deg, #2563EB, #0EA5E9)", opacity: isLoading ? 0.7 : 1, cursor: isLoading ? "not-allowed" : "pointer" }}>
            {isLoading ? "Updating..." : "Update Password"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
