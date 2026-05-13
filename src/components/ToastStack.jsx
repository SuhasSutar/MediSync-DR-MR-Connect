import { Toast, ToastContainer } from "react-bootstrap";
import { useToast } from "../context/ToastContext.jsx";

const ToastStack = () => {
  const { toasts, removeToast } = useToast();

  return (
    <ToastContainer position="top-end" className="toast-stack p-3">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          bg={toast.variant}
          autohide
          delay={3500}
          onClose={() => removeToast(toast.id)}
        >
          <Toast.Header>
            <strong className="me-auto">{toast.title}</strong>
          </Toast.Header>
          <Toast.Body className={toast.variant === "warning" ? "" : "text-white"}>
            {toast.message}
          </Toast.Body>
        </Toast>
      ))}
    </ToastContainer>
  );
};

export default ToastStack;
