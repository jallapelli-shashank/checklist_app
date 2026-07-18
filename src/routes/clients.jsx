import { createFileRoute } from '@tanstack/react-router'
import { getClients, updateClientChecklist } from '#/api/client.js';
import { useRouter } from '@tanstack/react-router';
import {format} from 'date-fns'
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Checkbox from '@mui/material/Checkbox';
import ClientFormModal from '#/components/ClientFormModal';
import { Link } from '@tanstack/react-router';
import { authStateFn } from '../lib/auth';


export const Route = createFileRoute('/clients')({
  beforeLoad: async () => await authStateFn(),
  loader: () => getClients(),
  component: RouteComponent,
})

function RouteComponent() {
  const clients = Route.useLoaderData();
  const router = useRouter()

  const handleChecklistUpdate = async ({id, item}) => {
    await updateClientChecklist({data: {id: id, item: item}})
    await router.invalidate()
  }

  const headerLabels = [
    "Onboarding Message",
    "Intro Call Scheduled",
    "Intro Call Done",
    "Intro Summary Sent",
    "Plan Ready",
    "Plan Sent",
    "Food Clarification Call",
    "Food Clarification Summary",
    "Medical Issue",
    "First Appointment Date",
    "First Summary",
    "First Followup Plan",
    "Second Appointment Date",
    "Second Summary",
    "Second Followup Plan",
    "Third Appointment Date",
    "Third Summary",
    "Third Followup Plan",
    "Fourth Appointment Date",
    "Fourth Summary",
    "Fourth Followup Plan",
    "Fifth Appointment Date",
    "Fifth Summary",
    "Fifth Followup Plan",
    "Sixth Appointment Date",
    "Sixth Summary",
    "Sixth Followup Plan",
  ]

  return (
    <>
      <div className='flex justify-between items-center px-2'>
        <Link to='/appointments' className='text-blue-400 text-[13px] py-1'>Appointments</Link>
        <ClientFormModal />
      </div>
      <TableContainer component={Paper} className='h-dvh'>
        <Table sx={{ minWidth: 650 }} stickyHeader size="small" aria-label="a dense table">
          <TableHead sx={{fontSize: "11px", fontWeight: "600"}} className='whitespace-nowrap bg-olive-400'>
            <TableRow sx={{fontSize: "11px", fontWeight: "600", position: 'relative'}}>
              <TableCell className='bg-indigo-200! font-semibold!' sx={{fontSize: "11px", fontWeight: "600", position: 'sticky', left: '0', zIndex: '10'}}>Client Name</TableCell>
              { headerLabels.map(label => (
                <TableCell className='bg-indigo-100!' sx={{fontSize: "11px", fontWeight: "600"}}>{label}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {clients.map((client) => (
              <TableRow
                key={client.id}
                sx={{ position: 'relative' }}
              >
                <TableCell component="th" scope="row" align='left' sx={{position: 'sticky', left: '0', zIndex: '10', backgroundColor: '#fff', whiteSpace: 'nowrap'}}>
                  <ClientFormModal client={client}/>
                </TableCell>
                <TableCell align='center'><Checkbox color='warning' size='small' checked={!!client.onboarding_message} onChange={() => handleChecklistUpdate({id: client.id, item: {onboarding_message: !client.onboarding_message}})} /></TableCell>
                <TableCell align='center'><Checkbox color='warning' size='small' checked={!!client.intro_call_scheduled} onChange={() => handleChecklistUpdate({id: client.id, item: {intro_call_scheduled: !client.intro_call_scheduled}})} /></TableCell>
                <TableCell align='center'><Checkbox color='warning' size='small' checked={!!client.intro_call_done} onChange={() => handleChecklistUpdate({id: client.id, item: {intro_call_done: !client.intro_call_done}})} /></TableCell>
                <TableCell align='center'><Checkbox color='warning' size='small' checked={!!client.intro_summary_sent} onChange={() => handleChecklistUpdate({id: client.id, item: {intro_summary_sent: !client.intro_summary_sent}})} /></TableCell>
                <TableCell align='center'><Checkbox color='warning' size='small' checked={!!client.plan_ready} onChange={() => handleChecklistUpdate({id: client.id, item: {plan_ready: !client.plan_ready}})} /></TableCell>
                <TableCell align='center'><Checkbox color='warning' size='small' checked={!!client.plan_sent} onChange={() => handleChecklistUpdate({id: client.id, item: {plan_sent: !client.plan_sent}})} /></TableCell>
                <TableCell align='center'><Checkbox color='warning' size='small' checked={!!client.food_clarification_call} onChange={() => handleChecklistUpdate({id: client.id, item: {food_clarification_call: !client.food_clarification_call}})} /></TableCell>
                <TableCell align='center'><Checkbox color='warning' size='small' checked={!!client.food_clarification_summary} onChange={() => handleChecklistUpdate({id: client.id, item: {food_clarification_summary: !client.food_clarification_summary}})} /></TableCell>
                <TableCell align='center'><Checkbox color='warning' size='small' checked={!!client.medical_issue} onChange={() => handleChecklistUpdate({id: client.id, item: {medical_issue: !client.medical_issue}})} /></TableCell>
                <TableCell align='center' sx={{fontWeight: "500"}}>{client.first_appointment_date ? format(client.first_appointment_date, 'MMMM dd, yyyy') : "NA"}</TableCell>
                <TableCell align='center'><Checkbox color='warning' size='small' checked={!!client.first_summary} onChange={() => handleChecklistUpdate({id: client.id, item: {first_summary: !client.first_summary}})} /></TableCell>
                <TableCell align='center'><Checkbox color='warning' size='small' checked={!!client.first_follow_up_plan} onChange={() => handleChecklistUpdate({id: client.id, item: {first_follow_up_plan: !client.first_follow_up_plan}})} /></TableCell>
                <TableCell align='center'>{client.second_appointment_date ? format(client.second_appointment_date, 'MMMM dd, yyyy') : "NA"}</TableCell>
                <TableCell align='center'><Checkbox color='warning' size='small' checked={!!client.second_summary} onChange={() => handleChecklistUpdate({id: client.id, item: {second_summary: !client.second_summary}})} /></TableCell>
                <TableCell align='center'><Checkbox color='warning' size='small' checked={!!client.second_follow_up_plan} onChange={() => handleChecklistUpdate({id: client.id, item: {second_follow_up_plan: !client.second_follow_up_plan}})} /></TableCell>
                <TableCell align='center'>{client.third_appointment_date ? format(client.third_appointment_date, 'MMMM dd, yyyy') : "NA"}</TableCell>
                <TableCell align='center'><Checkbox color='warning' size='small' checked={!!client.third_summary} onChange={() => handleChecklistUpdate({id: client.id, item: {third_summary: !client.third_summary}})} /></TableCell>
                <TableCell align='center'><Checkbox color='warning' size='small' checked={!!client.third_follow_up_plan} onChange={() => handleChecklistUpdate({id: client.id, item: {third_follow_up_plan: !client.third_follow_up_plan}})} /></TableCell>
                <TableCell align='center'>{client.fourth_appointment_date ? format(client.fourth_appointment_date, 'MMMM dd, yyyy') : "NA"}</TableCell>
                <TableCell align='center'><Checkbox color='warning' size='small' checked={!!client.fourth_summary} onChange={() => handleChecklistUpdate({id: client.id, item: {fourth_summary: !client.fourth_summary}})} /></TableCell>
                <TableCell align='center'><Checkbox color='warning' size='small' checked={!!client.fourth_follow_up_plan} onChange={() => handleChecklistUpdate({id: client.id, item: {fourth_follow_up_plan: !client.fourth_follow_up_plan}})} /></TableCell>
                <TableCell align='center'>{client.fifth_appointment_date ? format(client.fifth_appointment_date, 'MMMM dd, yyyy') : "NA"}</TableCell>
                <TableCell align='center'><Checkbox color='warning' size='small' checked={!!client.fifth_summary} onChange={() => handleChecklistUpdate({id: client.id, item: {fifth_summary: !client.fifth_summary}})} /></TableCell>
                <TableCell align='center'><Checkbox color='warning' size='small' checked={!!client.fifth_follow_up_plan} onChange={() => handleChecklistUpdate({id: client.id, item: {fifth_follow_up_plan: !client.fifth_follow_up_plan}})} /></TableCell>
                <TableCell align='center'>{client.sixth_appointment_date ? format(client.sixth_appointment_date, 'MMMM dd, yyyy') : "NA"}</TableCell>
                <TableCell align='center'><Checkbox color='warning' size='small' checked={!!client.sixth_summary} onChange={() => handleChecklistUpdate({id: client.id, item: {sixth_summary: !client.sixth_summary}})} /></TableCell>
                <TableCell align='center'><Checkbox color='warning' size='small' checked={!!client.sixth_follow_up_plan} onChange={() => handleChecklistUpdate({id: client.id, item: {sixth_follow_up_plan: !client.sixth_follow_up_plan}})} /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  )
}
