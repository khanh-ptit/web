import { useState } from "react";
import { Form, Input, Modal, message } from "antd";
import {
  userService,
  type CreateUserPayload,
} from "../../services/admin/user.service";
import { useAdminTranslate } from "../../hooks/useTranslate";

interface UserFormModalProps {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}

export function UserFormModal({
  open,
  onClose,
  onCreated,
}: UserFormModalProps) {
  const { t } = useAdminTranslate();
  const [form] = Form.useForm<CreateUserPayload>();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setSubmitting(true);
      await userService.createUser(values);
      message.success(t("users.modal.createSuccess"));
      form.resetFields();
      onCreated();
      onClose();
    } catch (error) {
      if (error && typeof error === "object" && "errorFields" in error) {
        return;
      }
      const errMsg =
        (error as { response?: { data?: { message?: string } } })?.response
          ?.data?.message || t("users.modal.createError");
      message.error(errMsg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      open={open}
      title={t("users.modal.createTitle")}
      okText={t("users.modal.submit")}
      cancelText={t("users.modal.cancel")}
      confirmLoading={submitting}
      onOk={handleSubmit}
      onCancel={handleCancel}
      destroyOnClose
    >
      <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
        <Form.Item
          name="name"
          label={t("users.modal.fields.name")}
          rules={[
            { required: true, message: t("users.modal.validation.required") },
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="username"
          label={t("users.modal.fields.username")}
          rules={[
            { required: true, message: t("users.modal.validation.required") },
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="email"
          label={t("users.modal.fields.email")}
          rules={[
            { required: true, message: t("users.modal.validation.required") },
            {
              type: "email",
              message: t("users.modal.validation.invalidEmail"),
            },
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="phone"
          label={t("users.modal.fields.phone")}
          rules={[
            { required: true, message: t("users.modal.validation.required") },
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="password"
          label={t("users.modal.fields.password")}
          rules={[
            { required: true, message: t("users.modal.validation.required") },
          ]}
        >
          <Input.Password />
        </Form.Item>
      </Form>
    </Modal>
  );
}
