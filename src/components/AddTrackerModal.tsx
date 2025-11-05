import { Fragment } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { QrCodeIcon, RssIcon, XMarkIcon } from '@heroicons/react/24/outline'

interface Props {
  open: boolean
  onClose: () => void
  onAdded?: () => void
}

export default function AddTrackerModal({ open, onClose, onAdded }: Props) {
  return (
    <Transition appear show={open} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child as={Fragment} enter="ease-out duration-200" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-150" leaveFrom="opacity-100" leaveTo="opacity-0">
          <div className="fixed inset-0 bg-black/30" />
        </Transition.Child>
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child as={Fragment} enter="ease-out duration-200" enterFrom="opacity-0 translate-y-4" enterTo="opacity-100 translate-y-0" leave="ease-in duration-150" leaveFrom="opacity-100 translate-y-0" leaveTo="opacity-0 translate-y-4">
              <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl">
                <div className="flex items-center justify-between mb-2">
                  <Dialog.Title className="text-lg font-semibold text-slate-900">Add tracker</Dialog.Title>
                  <button onClick={onClose} className="p-1 rounded hover:bg-slate-100"><XMarkIcon className="h-5 w-5" /></button>
                </div>
                <p className="text-sm text-slate-600 mb-4">Pair a new device by scanning its QR code or tapping NFC.</p>
                <div className="space-y-3">
                  <button className="w-full border rounded-lg p-3 flex items-center hover:bg-slate-50">
                    <QrCodeIcon className="h-5 w-5 mr-3" />
                    Scan QR code (placeholder)
                  </button>
                  <button className="w-full border rounded-lg p-3 flex items-center hover:bg-slate-50">
                    <RssIcon className="h-5 w-5 mr-3" />
                    Tap NFC (placeholder)
                  </button>
                </div>
                <div className="mt-6 flex justify-end">
                  <button onClick={() => { onAdded?.(); onClose() }} className="rounded-lg bg-indigo-600 text-white px-4 py-2 font-medium hover:bg-indigo-700">Done</button>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  )
}



