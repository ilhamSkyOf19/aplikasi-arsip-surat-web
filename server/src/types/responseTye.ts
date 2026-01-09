export type ResponseType<T> = {
  status: "failed" | "success";
  message: string;
  data: T;
};
