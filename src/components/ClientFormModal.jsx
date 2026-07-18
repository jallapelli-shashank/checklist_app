import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { useState } from 'react';
import { createClient, deleteClient, updateClientDetails } from '#/api/client.js';
import { useForm } from "@tanstack/react-form";
import { TextField } from "@mui/material"
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import {format} from 'date-fns'
import { useRouter } from '@tanstack/react-router';
import dayjs from 'dayjs';

export default function ClientFormModal({ client }) {
  const router = useRouter()
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleDelete = async () => {
    await deleteClient({data: {id: client.id}})

    router.invalidate('/clients')
  }

  const style = {
    position: 'absolute',
    top: '30%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 800,
    bgcolor: 'background.paper',
    boxShadow: 5,
    p: 2,
    borderRadius: 2
  };

  const form = useForm({
    defaultValues: {
      name: client ? client.name : "",
      firstAppointmentDate: client && client.first_appointment_date ? dayjs(client.first_appointment_date) : null,
      secondAppointmentDate: client && client.second_appointment_date ? dayjs(client.second_appointment_date) : null,
      thirdAppointmentDate: client && client.third_appointment_date ? dayjs(client.third_appointment_date) : null,
      fourthAppointmentDate: client && client.fourth_appointment_date ? dayjs(client.fourth_appointment_date) : null,
      fifthAppointmentDate: client && client.fifth_appointment_date ? dayjs(client.fifth_appointment_date) : null,
      sixthAppointmentDate: client && client.sixth_appointment_date ? dayjs(client.sixth_appointment_date) : null,
    },

    onSubmit: async ({ value }) => {
      const data = {
        name: value.name, 
        first_appointment_date: value.firstAppointmentDate ? format(value.firstAppointmentDate.toDate(), 'yyyy-MM-dd') : null,
        second_appointment_date: value.secondAppointmentDate ? format(value.secondAppointmentDate.toDate(), 'yyyy-MM-dd') : null,
        third_appointment_date: value.thirdAppointmentDate ? format(value.thirdAppointmentDate.toDate(), 'yyyy-MM-dd') : null,
        fourth_appointment_date: value.fourthAppointmentDate ? format(value.fourthAppointmentDate.toDate(), 'yyyy-MM-dd') : null,
        fifth_appointment_date: value.fifthAppointmentDate ? format(value.fifthAppointmentDate.toDate(), 'yyyy-MM-dd') : null,
        sixth_appointment_date: value.sixthAppointmentDate ? format(value.sixthAppointmentDate.toDate(), 'yyyy-MM-dd') : null,
      }
      if (client) {
        await updateClientDetails({data: {
          id: client.id,
          ...data
        }})
      } else {
        await createClient({data: data})
      }

      router.invalidate('/clients')
      form.reset()
      handleClose()
    }});

  
  return (
    <>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <Button onClick={handleOpen} className={client ? "text-black!" : "text-blue-400!"} sx={{justifyContent: client ? "left" : "center", fontSize: "13px", textTransform: "capitalize"}}>
          {client ? client.name : "Add new client"}
        </Button>
        <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box sx={style}>
            <form onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              form.handleSubmit()
            }}>
              <div className='flex justify-end'>
                { client ? 
                <Button type='button' variant='contained' size='small' sx={{textTransform: "capitalize", backgroundColor: "#b80000ff"}} onClick={() => handleDelete()}>
                  Delete Client
                </Button> :
                <></>  
              }
              </div>
              <div className="flex flex-col gap-5">
                <div>
                  <label className='text-[12px]' htmlFor="name">Name</label>
                  <form.Field 
                    name="name"
                    children={(field) => (
                      <>
                        <TextField 
                          id={field.name}
                          name={field.name}
                          sx={{width: '100%'}}
                          size='small'
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={(e) => field.handleChange(e.target.value)}
                        />
                      </>
                    )}
                  />
                </div>
                <div className='flex gap-x-3 gap-y-5 flex-wrap'>
                  <div className="flex flex-col gap-1">
                    <label className='text-[12px]' htmlFor="firstAppointmentDate">First Appointment Date</label>
                    <form.Field 
                      name="firstAppointmentDate"
                      required={false}
                      children={(field) => (
                        <>
                          <DatePicker 
                            name={field.name}
                            value={field.state.value}
                            onChange={(newValue) => field.handleChange(newValue)}
                          />
                        </>
                      )}
                    />
                  </div>
                  
                  <div className="flex flex-col gap-1">
                      <label className='text-[12px]' htmlFor="secondAppointmentDate">Second Appointment Date</label>
                      <form.Field 
                        name="secondAppointmentDate"
                        required={false}
                        children={(field) => (
                          <>
                            <DatePicker 
                              name={field.name}
                              value={field.state.value}
                              onChange={(newValue) => field.handleChange(newValue)}
                            />
                          </>
                        )}
                      />
                  </div>
                  <div className="flex flex-col gap-1">
                      <label className='text-[12px]' htmlFor="thirdAppointmentDate">Third Appointment Date</label>
                      <form.Field 
                        name="thirdAppointmentDate"
                        required={false}
                        children={(field) => (
                          <>
                            <DatePicker 
                              name={field.name}
                              value={field.state.value}
                              onChange={(newValue) => field.handleChange(newValue)}
                            />
                          </>
                        )}
                      />
                  </div>
                  <div className="flex flex-col gap-1">
                      <label className='text-[12px]' htmlFor="fourthAppointmentDate">Fourth Appointment Date</label>
                      <form.Field 
                        name="fourthAppointmentDate"
                        required={false}
                        children={(field) => (
                          <>
                            <DatePicker 
                              name={field.name}
                              value={field.state.value}
                              onChange={(newValue) => field.handleChange(newValue)}
                            />
                          </>
                        )}
                      />
                  </div>
                  <div className="flex flex-col gap-1">
                      <label className='text-[12px]' htmlFor="fifthAppointmentDate">Fifth Appointment Date</label>
                      <form.Field 
                        name="fifthAppointmentDate"
                        required={false}
                        children={(field) => (
                          <>
                            <DatePicker 
                              name={field.name}
                              value={field.state.value}
                              onChange={(newValue) => field.handleChange(newValue)}
                            />
                          </>
                        )}
                      />
                  </div>
                  <div className="flex flex-col gap-1">
                      <label className='text-[12px]' htmlFor="sixthAppointmentDate">Sixth Appointment Date</label>
                      <form.Field 
                        name="sixthAppointmentDate"
                        required={false}
                        children={(field) => (
                          <>
                            <DatePicker 
                              name={field.name}
                              value={field.state.value}
                              onChange={(newValue) => field.handleChange(newValue)}
                            />
                          </>
                        )}
                      />
                  </div>
                </div>
                <hr className='mt-3 mb-1 opacity-9' />
                <div>
                  <form.Subscribe
                    selector={(state) => [state.canSubmit, state.isSubmitting]}
                    children={([canSubmit, isSubmitting]) => (
                      <div className='flex gap-4 justify-end px-2'>
                        <Button type="button" onClick={() => handleClose()}>
                          Cancel
                        </Button>
                        <Button type="submit" variant="contained" disabled={!canSubmit}>
                          {client ? "Update" : isSubmitting ? 'Saving...' : 'Create'}
                        </Button>
                      </div>
                    )}
                  />
                </div>
              </div>
            </form>
          </Box>
        </Modal>
      </LocalizationProvider>
    </>
  )
}