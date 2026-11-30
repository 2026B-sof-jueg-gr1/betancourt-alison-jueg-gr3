/**
 * ModalQueue - Administrador de cola de modales
 * Impide estrictamente que se abran dos modales a la vez (evita solapamientos).
 * Si un modal está abierto, los nuevos modales se encolan y se muestran
 * en orden limpio cuando el modal actual se cierra.
 */
export class ModalQueueManager {
    constructor() {
        this.queue = [];
        this.activeModal = null;
    }

    /**
     * Encola un modal para abrirlo de forma segura
     * @param {Object} modal - Instancia del modal (debe tener open() y close())
     * @param {Array} args - Parámetros a pasar al método open()
     * @param {Boolean} priority - Si debe ir al frente de la cola (ej. Pausa manual)
     */
    enqueue(modal, args = [], priority = false) {
        if (!modal) return;

        // Si es el modal actualmente abierto, no duplicar
        if (this.activeModal === modal) {
            return;
        }

        // Si ya está en la cola, no duplicar
        const exists = this.queue.some(item => item.modal === modal);
        if (exists) {
            return;
        }

        const task = { modal, args };

        if (priority) {
            this.queue.unshift(task);
        } else {
            this.queue.push(task);
        }

        if (!this.activeModal) {
            this.processNext();
        }
    }

    /**
     * Notifica que un modal se ha cerrado y procesa el siguiente en la cola
     * @param {Object} modal 
     */
    notifyClosed(modal) {
        if (this.activeModal === modal) {
            this.activeModal = null;
            // Pequeña pausa de 120ms para transición visual suave
            setTimeout(() => {
                this.processNext();
            }, 120);
        }
    }

    processNext() {
        if (this.activeModal || this.queue.length === 0) {
            return;
        }

        const nextTask = this.queue.shift();
        this.activeModal = nextTask.modal;

        try {
            if (typeof nextTask.modal.openDirect === 'function') {
                nextTask.modal.openDirect(...nextTask.args);
            } else if (typeof nextTask.modal.open === 'function') {
                nextTask.modal.open(...nextTask.args);
            }
        } catch (err) {
            console.error("ModalQueue: Error al abrir modal en cola:", err);
            this.activeModal = null;
            this.processNext();
        }
    }

    /**
     * Comprueba si hay algún modal abierto actualmente
     */
    isAnyModalOpen() {
        return this.activeModal !== null || document.querySelector('.modal-overlay:not(.hidden)') !== null;
    }

    /**
     * Limpia la cola de modales
     */
    clear() {
        this.queue = [];
        this.activeModal = null;
    }
}

export const modalQueue = new ModalQueueManager();
