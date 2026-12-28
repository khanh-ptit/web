import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Alert, Button, Modal, Table, Typography, Upload, message } from 'antd';
import type { UploadFile } from 'antd';
import { DownloadOutlined, InboxOutlined } from '@ant-design/icons';
import {
  userService,
  type ImportResultDto,
  type ImportRowErrorDto,
} from '../../services/admin/user.service';
import { triggerBlobDownload } from '../../helpers/download.helper';
import { ROUTES } from '../../config/routes.config';
import { useAdminTranslate } from '../../hooks/useTranslate';

interface UserImportModalProps {
  open: boolean;
  onClose: () => void;
  onImported: () => void;
}

export function UserImportModal({
  open,
  onClose,
  onImported,
}: UserImportModalProps) {
  const { t } = useAdminTranslate();
  const navigate = useNavigate();
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [uploading, setUploading] = useState(false);
  const [downloadingTemplate, setDownloadingTemplate] = useState(false);
  const [result, setResult] = useState<ImportResultDto | null>(null);

  const handleDownloadTemplate = async () => {
    try {
      setDownloadingTemplate(true);
      const blob = await userService.downloadImportTemplate();
      triggerBlobDownload(blob, 'user-import-template.xlsx');
    } catch {
      message.error(t('users.importModal.templateError'));
    } finally {
      setDownloadingTemplate(false);
    }
  };

  const handleSubmit = async () => {
    const rawFile = fileList[0]?.originFileObj;
    if (!rawFile) {
      message.warning(t('users.importModal.selectFileWarning'));
      return;
    }

    try {
      setUploading(true);
      const importRes = await userService.importUsers(rawFile);
      setResult(importRes);
      message.success(
        t('users.importModal.importSuccess', {
          success: importRes.successCount,
          total: importRes.totalCount,
        }),
      );
      if (importRes.successCount > 0) {
        onImported();
      }
      handleClose();
      navigate(ROUTES.ADMIN.IMPORT_HISTORY);
    } catch (error) {
      const errMsg =
        (error as { response?: { data?: { message?: string } } })?.response
          ?.data?.message || t('users.importModal.importError');
      message.error(errMsg);
    } finally {
      setUploading(false);
    }
  };

  const handleClose = () => {
    setFileList([]);
    setResult(null);
    onClose();
  };

  return (
    <Modal
      open={open}
      title={t('users.importModal.title')}
      okText={t('users.importModal.submit')}
      cancelText={t('users.importModal.cancel')}
      confirmLoading={uploading}
      onOk={() => void handleSubmit()}
      onCancel={handleClose}
      width={600}
      destroyOnClose
    >
      <div style={{ marginBottom: 16 }}>
        <Button
          icon={<DownloadOutlined />}
          loading={downloadingTemplate}
          onClick={() => void handleDownloadTemplate()}
        >
          {t('users.importModal.downloadTemplate')}
        </Button>
      </div>

      <Upload.Dragger
        accept=".xlsx"
        maxCount={1}
        fileList={fileList}
        beforeUpload={(file) => {
          setFileList([
            {
              uid: file.uid,
              name: file.name,
              status: 'done',
              originFileObj: file,
            },
          ]);
          setResult(null);
          return false;
        }}
        onRemove={() => {
          setFileList([]);
          setResult(null);
        }}
      >
        <p className="ant-upload-drag-icon">
          <InboxOutlined />
        </p>
        <Typography.Paragraph style={{ marginBottom: 4 }}>
          {t('users.importModal.dragText')}
        </Typography.Paragraph>
        <Typography.Text type="secondary">
          {t('users.importModal.dragHint')}
        </Typography.Text>
      </Upload.Dragger>

      {result && (
        <div style={{ marginTop: 16 }}>
          <Alert
            type={result.errorCount > 0 ? 'warning' : 'success'}
            showIcon
            message={t('users.importModal.summary', {
              total: result.totalCount,
              success: result.successCount,
              error: result.errorCount,
            })}
            style={{ marginBottom: result.errors.length > 0 ? 12 : 0 }}
          />

          {result.errors.length > 0 && (
            <Table<ImportRowErrorDto>
              size="small"
              rowKey={(record, idx) => `${record.rowNumber}-${idx}`}
              dataSource={result.errors}
              pagination={{ pageSize: 5 }}
              columns={[
                {
                  title: t('users.importModal.rowColumn'),
                  dataIndex: 'rowNumber',
                  width: 80,
                },
                {
                  title: t('users.importModal.messageColumn'),
                  dataIndex: 'message',
                },
              ]}
            />
          )}
        </div>
      )}
    </Modal>
  );
}
