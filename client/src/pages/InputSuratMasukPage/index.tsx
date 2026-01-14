import { useEffect, type FC } from "react";
import HeaderPage from "../../components/HeaderPage";
import BoxInputText from "../../components/BoxInputText";
import { useController, useForm } from "react-hook-form";
import type {
  SuratMasukCreateRequestType,
  SuratMasukUpdateRequestType,
} from "../../models/suratMasuk-model";
import { zodResolver } from "@hookform/resolvers/zod";
import { SuratMasukValidation } from "../../validations/suratMasuk-validation";
import BoxInputDate from "../../components/BoxInputDate";
import BoxInputFile from "../../components/BoxInputFile";
import ButtonSubmit from "../../components/ButtonSubmit";
import { useMutation, useQuery } from "@tanstack/react-query";
import { SuratMasukService } from "../../services/suratMasuk.service";
import { useNavigate, useParams } from "react-router-dom";
import ButtonBack from "../../components/ButtonBack";

const InputSuratMasukPage: FC = () => {
  // get id from params
  const idParam = useParams().id;
  const id = idParam ? Number(idParam) : undefined;

  const { data: dataSuratMasuk } = useQuery({
    queryKey: ["suratMasukUpdate", id],
    queryFn: () => SuratMasukService.readDetail(+id!),
    enabled: typeof id === "number" && !isNaN(id),
  });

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
  } = useForm<SuratMasukCreateRequestType | SuratMasukUpdateRequestType>({
    defaultValues: {
      dokumen: [],
    },
    resolver: zodResolver(
      id ? SuratMasukValidation.UPDATE : SuratMasukValidation.CREATE
    ),
  });

  // set value if id hotel is existing
  useEffect(() => {
    if (id && dataSuratMasuk?.data) {
      reset({
        nomorSurat: dataSuratMasuk.data?.nomorSurat,
        pengirim: dataSuratMasuk.data?.pengirim,
        perihal: dataSuratMasuk.data?.perihal,
        tanggalMasuk: dataSuratMasuk.data?.tanggalMasuk.toString(),
      });
    }
  }, [id, dataSuratMasuk?.data]);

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
    mutationFn: (data: FormData) => {
      if (id && dataSuratMasuk?.data) {
        return SuratMasukService.update({ id: +id, data });
      } else {
        return SuratMasukService.create(data);
      }
    },
    onSuccess: () => {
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
  const onSubmit = async (
    data: SuratMasukCreateRequestType | SuratMasukUpdateRequestType
  ) => {
    try {
      // form data
      const formData = new FormData();

      // data files
      if (data.dokumen) {
        data.dokumen.forEach((file) => formData.append("dokumen", file));
      }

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
    <main className="w-full h-screen flex flex-col justify-start items-start">
      {/* header */}
      <HeaderPage
        title={id ? "update surat masuk" : "tambah surat masuk"}
        subTitle={`Silahkan ${id ? "Update" : "Tambah"} Surat Masuk`}
      />

      {/* from input */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-[80%] grid grid-cols-2 mt-12"
      >
        {/* input nomor surat */}
        <div className="col-span-1 w-[90%]">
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
        <div className="col-span-1 w-[90%]">
          <BoxInputDate<
            SuratMasukCreateRequestType | SuratMasukUpdateRequestType
          >
            controller={tanggalMasukController}
            label="tanggal masuk"
            required={true}
            oldValue={dataSuratMasuk?.data?.tanggalMasuk}
          />
        </div>

        {/* input perihal */}
        <div className="col-span-1 w-[90%]">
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
        <div className="col-span-1 w-[90%]">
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
        <div className="col-span-2 w-[90%]">
          <BoxInputFile<
            SuratMasukCreateRequestType | SuratMasukUpdateRequestType
          >
            label="Dokumen"
            controller={dokumenController}
            required={true}
            clearError={() => clearErrors("dokumen")}
          />
        </div>

        {/* button back */}
        <div className="col-span-1 mt-6">
          <div className="w-[90%]">
            <ButtonBack link="/surat-masuk" />
          </div>
        </div>

        {/* button submit */}
        <div className="col-span-1 mt-6">
          <div className="w-[90%]">
            <ButtonSubmit label="SUBMIT" loading={isPending} />
          </div>
        </div>
      </form>
    </main>
  );
};

export default InputSuratMasukPage;
