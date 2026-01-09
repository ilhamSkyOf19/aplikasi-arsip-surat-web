import type { FC } from "react";
import logoPolisi from "../../assets/logo/Lambang_Polda_Lampung.webp";
import BoxInputText from "../../components/BoxInputText";
import BoxInputPassword from "../../components/BoxInputPassword";
import ButtonSubmit from "../../components/ButtonSubmit";

const LoginPage: FC = () => {
  return (
    <main className="w-screen h-screen flex flex-row justify-start items-center px-12">
      {/* label */}
      <section className="flex-1 h-full flex flex-col justify-center items-center">
        {/* icon */}
        <div className="w-70 h-70 overflow-hidden">
          <img
            src={logoPolisi}
            alt="logo polisi"
            className="w-full h-full object-contain"
            loading="lazy"
          />
        </div>

        {/* title */}
        <h2 className="text-4xl font-bold text-primary-black mt-4 relative pb-4">
          Aplikasi Arsip Surat
        </h2>

        {/* line */}
        <div className="w-[80%] my-2 h-px bg-primary-black/50" />

        {/* brand */}
        <div className="w-full flex flex-col mt-2 justify-start items-center gap-1">
          <p className="text-xl font-medium text-primary-black/80">
            Kepolisian Resor Metro
          </p>
          <p className="text-xl font-medium text-primary-black/80">
            Kepolisian Daerah Lampung
          </p>
        </div>
      </section>

      {/* input */}
      <section className="flex-1 h-full flex flex-col justify-center items-center">
        <form className="w-[70%] h-[70vh] flex flex-col justify-start items-center px-12 pt-20 pb-12 bg-white shadow-[0_2px_10px_2px_rgba(0,0,0,0.05)] rounded-2xl">
          {/* title */}
          <div className="w-full flex flex-col justify-start items-start mb-4">
            <h2 className="text-xl font-semibold">Selamat Datang,</h2>
            <p className="text-base">Masuk ke akun Anda untuk melanjutkan.</p>
          </div>

          <div className="w-full flex flex-col justify-start items-start gap-2">
            {/* email */}
            <BoxInputText
              label="Email"
              name="email"
              placeholder="Masukan email ..."
            />

            {/* password */}
            <BoxInputPassword
              label="Password"
              name="password"
              placeholder="Masukan password ..."
            />
          </div>

          {/* button submit */}
          <div className="w-full mt-6">
            <ButtonSubmit label="MASUK" />
          </div>
        </form>
      </section>
    </main>
  );
};

export default LoginPage;
