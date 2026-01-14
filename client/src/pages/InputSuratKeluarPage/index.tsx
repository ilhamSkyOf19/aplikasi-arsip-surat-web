import { useEffect, type FC } from "react";
import HeaderPage from "../../components/HeaderPage";
import BoxInputText from "../../components/BoxInputText";
import { useController, useForm } from "react-hook-form";
import type {
  SuratMasukCreateRequestType,
  SuratMasukUpdateRequestType,
} from "../../models/suratMasuk-model";
import { zodResolver } from "@hookform/resolvers/zod";
import BoxInputDate from "../../components/BoxInputDate";
import BoxInputFile from "../../components/BoxInputFile";
import ButtonSubmit from "../../components/ButtonSubmit";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { SuratKeluarService } from "../../services/suratKeluar.service";
import type {
  SuratKeluarCreateRequestType,
  SuratKeluarUpdateRequestType,
} from "../../models/suratKeluar-model";
import { SuratKeluarValidation } from "../../validations/suratKeluar-validation";
import ButtonBack from "../../components/ButtonBack";

const InputSuratKeluarPage: FC = () => {
  // get id from params
  const idParam = useParams().id;
  const id = idParam ? Number(idParam) : undefined;

  const { data: dataSuratKeluar } = useQuery({
    queryKey: ["suratKeluarUpdate", id],
    queryFn: () => SuratKeluarService.readDetail(+id!),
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
  } = useForm<SuratKeluarCreateRequestType | SuratKeluarUpdateRequestType>({
    defaultValues: {
      dokumen: [],
    },
    resolver: zodResolver(
      id ? SuratKeluarValidation.UPDATE : SuratKeluarValidation.CREATE
    ),
  });

  // set value if id hotel is existing
  useEffect(() => {
    if (id && dataSuratKeluar?.data) {
      reset({
        nomorSurat: dataSuratKeluar.data?.nomorSurat,
        penerima: dataSuratKeluar.data?.penerima,
        perihal: dataSuratKeluar.data?.perihal,
        tanggalKeluar: dataSuratKeluar.data?.tanggalKeluar.toString(),
      });
    }
  }, [id, dataSuratKeluar?.data]);

  //   use control for tanggal masuk
  const tanggalKeluarController = useController({
    name: "tanggalKeluar",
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
      if (id && dataSuratKeluar?.data) {
        return SuratKeluarService.update({ id: +id, data });
      } else {
        return SuratKeluarService.create(data);
      }
    },
    onSuccess: () => {
      // navigate
      navigate("/surat-keluar");

      //   reset
      reset();
    },
    onError: (error) => {
      console.log(error);
    },
  });

  // handle submit
  const onSubmit = async (
    data: SuratKeluarCreateRequestType | SuratKeluarUpdateRequestType
  ) => {
    try {
      // form data
      const formData = new FormData();

      // data files
      if (data.dokumen) {
        data.dokumen.forEach((file) => formData.append("dokumen", file));
      }

      formData.append("nomorSurat", data.nomorSurat || "");
      formData.append("penerima", data.penerima || "");
      formData.append("perihal", data.perihal || "");
      formData.append("tanggalKeluar", data.tanggalKeluar || "");

      await mutateAsync(formData);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <main className="w-full h-screen flex flex-col justify-start items-start">
      {/* header */}
      <HeaderPage
        title={id ? "update surat keluar" : "tambah surat keluar"}
        subTitle={`Silahkan ${id ? "Update" : "Tambah"} Surat Keluar`}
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
        {/* input tanggal keluar */}
        <div className="col-span-1 w-[90%]">
          <BoxInputDate<
            SuratKeluarCreateRequestType | SuratKeluarUpdateRequestType
          >
            controller={tanggalKeluarController}
            label="tanggal keluar"
            required={true}
            oldValue={dataSuratKeluar?.data?.tanggalKeluar}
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
            register={register("penerima")}
            label="Penerima"
            name="penerima"
            placeholder="Masukan Pengirim ..."
            errorMessage={errors.penerima?.message}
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
            <ButtonBack link="/surat-keluar" />
          </div>
        </div>

        {/* button submit */}
        <div className="col-span-1 mt-6">
          <ButtonSubmit label="SUBMIT" loading={isPending} />
        </div>
      </form>
    </main>
  );
};

export default InputSuratKeluarPage;
