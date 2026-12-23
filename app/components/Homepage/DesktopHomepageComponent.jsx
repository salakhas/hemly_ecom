import Image from "next/image";
import Link from "next/link";
import React from "react";

const DesktopHomepageComponent = () => {
  return (
    <div className="w-full h-[calc(100dvh-90px)] bg-[#f3f0f1] relative overflow-hidden">
      <div className="pt-[103px] ml-[100px]">
        <h1 className="font-montserrat  text-black text-[64px] leading-[64px] tracking-normal text-bold max-w-[577px]">
          FIND CLOTHES THAT MATCHES YOUR STYLE
        </h1>
        <p className="py-[32px] text-[16px] leading-[22px] tracking-normal max-w-[545px] text-[#625f60]">
          Browse through our diverse range of meticulously crafted garments,
          designed to bring out your individuality and cater to your sense of
          style.
        </p>
        <Link
          className="bg-black min-w-[210px] h-[52px] rounded-full py-[14px] px-[54px] "
          href="/shop"
        >
          Shop Now
        </Link>
        <div className="flex gap-[32px] mt-[50px] items-center">
          <div className="flex flex-col">
            <h1 className="text-[40px] font-extrabold text-black">200+</h1>
            <p className="text-[#625f60] text-[16px] ">International Brands</p>
          </div>
          <div className="w-[1px] h-[74px] bg-[#dbd8d9]"></div>
          <div className="flex flex-col">
            <h1 className="text-[40px] font-extrabold text-black">2,000+</h1>
            <p className="text-[#625f60] text-[16px] ">High-Quality Products</p>
          </div>
          <div className="w-[1px] h-[74px] bg-[#dbd8d9]"></div>
          <div className="flex flex-col">
            <h1 className="text-[40px] font-extrabold text-black">30,000+</h1>
            <p className="text-[#625f60] text-[16px] ">Happy Customers</p>
          </div>
        </div>
      </div>

      <Image
        src="/hero-image.webp"
        alt="Two models wearing black denim jackets and white hoodies"
        width={560}
        height={663}
        preload
        className="h-auto w-full max-w-[420px] md:max-w-[560px] absolute top-[40px] right-[50px]"
      />
      <Image
        src="/BlackStar.png"
        alt="A black star"
        width={104}
        height={104}
        preload
        className="absolute top-[121px] right-[5%]"
      />
      <Image
        src="/BlackStar.png"
        alt="A smaller black star"
        width={56}
        height={56}
        preload
        className="absolute top-[300px] right-[35%]"
      />
    </div>
  );
};

export default DesktopHomepageComponent;
