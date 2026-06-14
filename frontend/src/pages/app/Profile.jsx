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

  const pf = useForm();
  const pwf = useForm();

  const card = { background: darkMode ? "#0f172a" : "#ffffff", border: `1px solid ${darkMode ? "#1e293b" : "#e2e8f0"}`, borderRadius: 16, padding: 24 };
  const text = darkMode ? "#f1f5f9" : "#0f172a";
  const muted = darkMode ? "#475569" : "#94a3b8";
  const inp = { width: "100%", padding: "11px 14px 11px 42px", borderRadius: 12, fontSize: 14, outline: "none", background: darkMode ? "#0a0f1e" : "#f8fafc", border: `1.5px solid ${darkMode ? "#1e293b" : "#e2e8f0"}`, color: text, transition: "border-color 0.2s" };
  const grad = "linear-gradient(135deg, #2563EB, #0EA5E9)";

  useEffect(() => {
    dispatch(setPageTitle("Profile"));
    dispatch(fetchProfile());
  }, [dispatch]);

  useEffect(() => {
    if (profile) pf.reset({ firstName: profile.firstName, lastName: profile.lastName, email: profile.email, phone: profile.phone, address: profile.address, garageLocation: profile.garageLocation });
  }, [profile]);

  const onDrop = useCallback(async (files) => {
    const file = files[0];
    if (!file) return;
    setAvatarPreview(URL.createObjectURL(file));
    const fd = new FormData();
    fd.append("avatar", file);
    dispatch(uploadAvatar(fd));
  }, [dispatch]);

  const { getRootProps, getInputProps } = useDropzone({ onDrop, accept: { "image/*": [] }, maxFiles: 1 });
  const onPfSubmit = (data) => dispatch(updateProfile(data));
  const onPwSubmit = async (data) => { const r = await dispatch(changePassword(data)); if (!r.error) pwf.reset(); };

  const Field = ({ name, label, type = "text", Icon, form, extra = {} }) => (
    <div>
      <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: muted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>{label}</label>
      <div style={{ position: "relative" }}>
        <Icon style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", width: 16, height: 16, color: darkMode ? "#334155" : "#94a3b8" }} />
        <input type={type} {...form.register(name)} style={{ ...inp, ...extra }}
          onFocus={(e) => e.target.style.borderColor = "#2563EB"}
          onBlur={(e) => e.target.style.borderColor = darkMode ? "#1e293b" : "#e2e8f0"} />
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth: 640, margin: "0 auto", display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: text, letterSpacing: "-0.03em" }}>Profile</h1>
        <p style={{ fontSize: 14, color: muted, marginTop: 4 }}>Manage your account information</p>
      </div>

      {/* Avatar */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} style={card}>
        <p style={{ fontSize: 15, fontWeight: 700, color: text, marginBottom: 20 }}>Profile Photo</p>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div {...getRootProps()} style={{ position: "relative", cursor: "pointer" }}>
            <input {...getInputProps()} />
            <div style={{ width: 72, height: 72, borderRadius: 20, background: grad, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 800, color: "#fff", overflow: "hidden" }}>
              {avatarPreview || profile?.avatar
                ? <img src={avatarPreview || profile?.avatar} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                : profile?.firstName?.[0] || "U"
              }
            </div>
            <div style={{ position: "absolute", bottom: -4, right: -4, width: 26, height: 26, borderRadius: "50%", background: grad, display: "flex", alignItems: "center", justifyContent: "center", border: `2px solid ${darkMode ? "#0f172a" : "#fff"}` }}>
              <HiOutlineCamera style={{ width: 13, height: 13, color: "#fff" }} />
            </div>
          </div>
          <div>
            <p style={{ fontSize: 15, fontWeight: 700, color: text }}>{profile?.firstName} {profile?.lastName}</p>
            <p style={{ fontSize: 13, color: muted, marginTop: 2 }}>{profile?.email}</p>
            <p style={{ fontSize: 12, color: darkMode ? "#334155" : "#cbd5e1", marginTop: 4 }}>Click to update photo</p>
          </div>
        </div>
      </motion.div>

      {/* Personal Info */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} style={card}>
        <p style={{ fontSize: 15, fontWeight: 700, color: text, marginBottom: 20 }}>Personal Information</p>
        <form onSubmit={pf.handleSubmit(onPfSubmit)} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <Field name="firstName" label="First Name" Icon={HiOutlineUser} form={pf} />
            <Field name="lastName" label="Last Name" Icon={HiOutlineUser} form={pf} />
          </div>
          <Field name="email" label="Email" type="email" Icon={HiOutlineEnvelope} form={pf} />
          <Field name="phone" label="Phone" type="tel" Icon={HiOutlinePhone} form={pf} />
          <Field name="address" label="Address" Icon={HiOutlineMapPin} form={pf} />
          <Field name="garageLocation" label="Garage Location" Icon={HiOutlineMapPin} form={pf} />
          <button type="submit" disabled={isUpdating} style={{ alignSelf: "flex-start", padding: "10px 24px", borderRadius: 12, border: "none", cursor: isUpdating ? "not-allowed" : "pointer", fontSize: 14, fontWeight: 700, color: "#fff", background: grad, opacity: isUpdating ? 0.7 : 1 }}>
            {isUpdating ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </motion.div>

      {/* Change Password */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} style={card}>
        <p style={{ fontSize: 15, fontWeight: 700, color: text, marginBottom: 20 }}>Change Password</p>
        <form onSubmit={pwf.handleSubmit(onPwSubmit)} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {[
            { name: "currentPassword", label: "Current Password", show: showPw, toggle: () => setShowPw(!showPw) },
            { name: "newPassword", label: "New Password", show: showNew, toggle: () => setShowNew(!showNew) },
          ].map((f) => (
            <div key={f.name}>
              <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: muted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>{f.label}</label>
              <div style={{ position: "relative" }}>
                <HiOutlineLockClosed style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", width: 16, height: 16, color: darkMode ? "#334155" : "#94a3b8" }} />
                <input type={f.show ? "text" : "password"} {...pwf.register(f.name)} style={{ ...inp, paddingRight: 44 }}
                  onFocus={(e) => e.target.style.borderColor = "#2563EB"}
                  onBlur={(e) => e.target.style.borderColor = darkMode ? "#1e293b" : "#e2e8f0"} />
                <button type="button" onClick={f.toggle} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: darkMode ? "#334155" : "#94a3b8" }}>
                  {f.show ? <HiOutlineEyeSlash style={{ width: 16, height: 16 }} /> : <HiOutlineEye style={{ width: 16, height: 16 }} />}
                </button>
              </div>
            </div>
          ))}
          <button type="submit" disabled={isLoading} style={{ alignSelf: "flex-start", padding: "10px 24px", borderRadius: 12, border: "none", cursor: isLoading ? "not-allowed" : "pointer", fontSize: 14, fontWeight: 700, color: "#fff", background: grad, opacity: isLoading ? 0.7 : 1 }}>
            {isLoading ? "Updating..." : "Update Password"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
