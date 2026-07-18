import { createFileRoute } from '@tanstack/react-router'
import { getClients } from '#/api/client.js'
import { isToday } from 'date-fns'
import { useEffect, useState } from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Link } from '@tanstack/react-router';
import { authStateFn } from '../lib/auth';

export const Route = createFileRoute('/appointments')({
  beforeLoad: () => authStateFn(),
  loader: () => getClients(),
  component: RouteComponent,
})

function RouteComponent() {
  const clients = Route.useLoaderData();
  const [appointments, setAppointments] = useState([])

  useEffect(() => {
    getTodaysAppointments()
  }, [])

  const getTodaysAppointments = () => {
    const filteredClients =  clients.map(client => {
      if (isToday(client.first_appointment_date)) {
        return {name: client.name, label: "First Appointment"}
      } else if (isToday(client.second_appointment_date)) {
        return {name: client.name, label: "Second Appointment"}
      } else if (isToday(client.fifth_appointment_date)) {
        return {name: client.name, label: "Fifth Appointment"}
      }
    }).filter(data => data !== undefined)

    setAppointments(filteredClients)
  }

  return (
    <>
      <div className='py-3 px-3'><Link to={"/clients"} className='text-blue-400 text-[13px] py-1'>← Go Back</Link></div>
      <hr className='opacity-9' />
      <TableContainer component={Paper} className='h-dvh' sx={{borderRadius: '0'}}>
        <Table sx={{ minWidth: 650, borderRadius: '0' }} stickyHeader size="small" aria-label="a dense table">
          <TableHead sx={{fontSize: "11px", fontWeight: "600"}} className='whitespace-nowrap bg-olive-400'>
            <TableRow sx={{fontSize: "11px", fontWeight: "600", position: 'relative'}}>
              <TableCell sx={{backgroundColor: '#000', color: "#fff"}}>Client Name</TableCell>
              <TableCell sx={{backgroundColor: '#000', color: "#fff"}}>Appointment #</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {appointments.map(appointment => (
              <TableRow
                key={appointment.name}
                sx={{ position: 'relative' }}>
                <TableCell>{appointment.name}</TableCell>
                <TableCell>{appointment.label}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  )
}
