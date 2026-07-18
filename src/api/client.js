import { createServerFn } from "@tanstack/react-start";
import { prisma } from "../../db/prisma";

export const getClients = createServerFn({
  method: 'GET',
}).handler(async () => {
  return await prisma.client.findMany({
    orderBy: { createdAt: 'asc' },
  })
})

export const createClient = createServerFn({
  method: "POST",
})
.handler(async ({ data }) => {
  return await prisma.client.create({
    data: {
      name: data.name,
      first_appointment_date: data.first_appointment_date ? new Date(`${data.first_appointment_date}T00:00:00.000Z`) : null,
      second_appointment_date: data.second_appointment_date ? new Date(`${data.second_appointment_date}T00:00:00.000Z`) : null,
      third_appointment_date: data.third_appointment_date ? new Date(`${data.third_appointment_date}T00:00:00.000Z`) : null,
      fourth_appointment_date: data.fourth_appointment_date ? new Date(`${data.fourth_appointment_date}T00:00:00.000Z`) : null,
      fifth_appointment_date: data.fifth_appointment_date ? new Date(`${data.fifth_appointment_date}T00:00:00.000Z`) : null,
      sixth_appointment_date: data.sixth_appointment_date ? new Date(`${data.sixth_appointment_date}T00:00:00.000Z`) : null,
    }
  })
})

export const updateClientDetails = createServerFn({
  method: "POST",
})
.handler(async ({ data }) => {
  return await prisma.client.update({
    where: {
      id: data.id
    },
    data: {
      name: data.name,
      first_appointment_date: data.first_appointment_date ? new Date(`${data.first_appointment_date}T00:00:00.000Z`) : null,
      second_appointment_date: data.second_appointment_date ? new Date(`${data.second_appointment_date}T00:00:00.000Z`) : null,
      third_appointment_date: data.third_appointment_date ? new Date(`${data.third_appointment_date}T00:00:00.000Z`) : null,
      fourth_appointment_date: data.fourth_appointment_date ? new Date(`${data.fourth_appointment_date}T00:00:00.000Z`) : null,
      fifth_appointment_date: data.fifth_appointment_date ? new Date(`${data.fifth_appointment_date}T00:00:00.000Z`) : null,
      sixth_appointment_date: data.sixth_appointment_date ? new Date(`${data.sixth_appointment_date}T00:00:00.000Z`) : null,
    }
  }) 
})

export const updateClientChecklist = createServerFn({
  method: 'POST',
})
.handler(async ({data}) => {
  return await prisma.client.update({
    where: {
      id: data.id
    },
    data: data.item
  })
})

export const deleteClient = createServerFn({
  method: 'POST',
})
.handler(async ({data}) => {
  console.log(data);
  return await prisma.client.delete({
    where: {
      id: data.id
    }
  })
})