import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { BuyCourse } from "../../../../services/operations/studentFeaturesAPI.service";
import IconBtn from "../../../common/IconBtn";

export default function RenderTotalAmount() {
  const { total, cart } = useSelector((state) => state.cart);
  const { token } = useSelector((state) => state.auth);
  const { user } = useSelector((state) => state.profile);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [coupon, setCoupon] = useState("");

  const handleBuyCourse = () => {
    if (coupon !== "FREECOURSE") {
      toast.error("Invalid coupon code! Payment is currently disabled.");
      return;
    }
    const courses = cart.map((course) => course._id);
    BuyCourse(token, courses, user, navigate, dispatch);
  };

  return (
    <div className="min-w-[240px] rounded-md greenBgShadow p-6">
      <p className="mb-1 text-sm font-medium text-richblack-300">Total:</p>
      <p className="mb-4 text-3xl font-medium text-yellow-100">
        ₹ {coupon === "FREECOURSE" ? 0 : total}
      </p>
      <input
        type="text"
        placeholder="Coupon Code"
        value={coupon}
        onChange={(e) => setCoupon(e.target.value)}
        className="w-full mb-6 p-2 rounded-md bg-richblack-700 text-richblack-5 outline-none border border-richblack-600 focus:border-yellow-50"
      />
      <IconBtn
        text="Buy Now"
        onClick={handleBuyCourse}
        customClasses="w-full justify-center"
      />
    </div>
  );
}
