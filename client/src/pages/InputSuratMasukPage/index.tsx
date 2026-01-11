import { type FC } from "react";
import HeaderPage from "../../components/HeaderPage";
import BoxInputText from "../../components/BoxInputText";
import { useController, useForm } from "react-hook-form";
import type { SuratMasukCreateRequestType } from "../../models/suratMasuk-model";
import { zodResolver } from "@hookform/resolvers/zod";
import { SuratMasukValidation } from "../../validations/suratMasuk-validation";
import BoxInputDate from "../../components/BoxInputDate";
import BoxInputFile from "../../components/BoxInputFile";
import ButtonSubmit from "../../components/ButtonSubmit";
import { useMutation } from "@tanstack/react-query";
import { SuratMasukService } from "../../services/suratMasuk.service";
import { useNavigate } from "react-router-dom";

const InputSuratMasukPage: FC = () => {
  // navigate
  const navigate = useNavigate();
  // use form
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    clearErrors,
    reset,
  } = useForm<SuratMasukCreateRequestType>({
    defaultValues: {
      dokumen: [],
    },
    resolver: zodResolver(SuratMasukValidation.CREATE),
  });

  //   use control for tanggal masuk
  const tanggalMasukController = useController({
    name: "tanggalMasuk",
    control,
  });

  //   use control for dokumen
  const dokumenController = useController({
    name: "dokumen",
    control,
  });

  //   use mutation
  const { mutateAsync, isPending } = useMutation({
    mutationFn: (data: FormData) => SuratMasukService.create(data),
    onSuccess: (data) => {
      // navigate
      navigate("/surat-masuk");

      //   reset
      reset();
    },
    onError: (error) => {
      console.log(error);
    },
  });

  // handle submit
  const onSubmit = async (data: SuratMasukCreateRequestType) => {
    try {
      // form data
      const formData = new FormData();

      // data files
      data.dokumen.forEach((file) => formData.append("dokumen", file));

      formData.append("nomorSurat", data.nomorSurat || "");
      formData.append("pengirim", data.pengirim || "");
      formData.append("perihal", data.perihal || "");
      formData.append("tanggalMasuk", data.tanggalMasuk || "");

      await mutateAsync(formData);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="w-full h-screen flex flex-col justify-start items-start">
      {/* header */}
      <HeaderPage
        title="tambah surat masuk"
        subTitle="Silahkan Tambah Surat Masuk"
      />

      {/* from input */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-[80%] grid grid-cols-2 grid-rows-6 mt-12"
      >
        {/* input nomor surat */}
        <div className="col-span-1 w-[90%] h-26">
          <BoxInputText
            register={register("nomorSurat")}
            label="Nomor Surat"
            name="nomorSurat"
            placeholder="Masukan Nomor Surat ..."
            errorMessage={errors.nomorSurat?.message}
            required={true}
          />
        </div>
        {/* input tanggal masuk */}
        <div className="col-span-1 w-[90%] h-26">
          <BoxInputDate<SuratMasukCreateRequestType>
            controller={tanggalMasukController}
            label="tanggal masuk"
            required={true}
          />
        </div>

        {/* input perihal */}
        <div className="col-span-1 w-[90%] h-26">
          <BoxInputText
            register={register("perihal")}
            label="Perihal"
            name="perihal"
            placeholder="Masukan Perihal ..."
            errorMessage={errors.perihal?.message}
            required={true}
          />
        </div>

        {/* input pengirim */}
        <div className="col-span-1 w-[90%] h-26">
          <BoxInputText
            register={register("pengirim")}
            label="Pengirim"
            name="pengirim"
            placeholder="Masukan Pengirim ..."
            errorMessage={errors.pengirim?.message}
            required={true}
          />
        </div>

        {/* input file */}
        <div className="col-span-2 w-[90%] h-26">
          <BoxInputFile<SuratMasukCreateRequestType>
            label="Dokumen"
            controller={dokumenController}
            required={true}
            clearError={() => clearErrors("dokumen")}
          />
        </div>

        {/* button submit */}
        <div className="col-span-1 mt-12">
          <ButtonSubmit label="SUBMIT" loading={isPending} />
        </div>
      </form>
    </div>
  );
};

export default InputSuratMasukPage;
