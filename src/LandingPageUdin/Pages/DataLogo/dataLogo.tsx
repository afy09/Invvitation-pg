import React, { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

interface Logo {
  id: number;
  nama: string;
  file_url: string;
}

const DataLogo: React.FC = () => {
  const [logos, setLogos] = useState<Logo[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchLogos = async () => {
    try {
      const token = Cookies.get("token");
      const res = await fetch(`${process.env.REACT_APP_API_BASE_URL}/api/data-logo`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!res.ok) throw new Error("Gagal ambil data logo");

      const result = await res.json();
      setLogos(Array.isArray(result) ? result : []);
    } catch (err) {
      console.error(err);
      setLogos([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogos();
  }, []);

  if (loading) {
    return <div className="text-center py-5">Loading logo...</div>;
  }

  return (
    <div className="my-10">
      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-4 justify-items-center">
        {logos.map((logo) => (
          <div key={logo.id} onClick={() => navigate(`/detail-bidang/${encodeURIComponent(logo.nama)}`)} className="flex flex-col items-center cursor-pointer hover:shadow-lg transition">
            <img src={logo.file_url} alt={logo.nama} className="w-20 h-20 object-contain" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default DataLogo;
