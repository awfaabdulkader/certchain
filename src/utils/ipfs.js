const PINATA_JWT = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySW5mb3JtYXRpb24iOnsiaWQiOiJlZWVkZTY5OC0yOWFkLTQ1NDQtYTVhOS0yYWE3MGYyMWI1YTciLCJlbWFpbCI6ImEuYXdmYWFiZHVsa2FkZXJAZ21haWwuY29tIiwiZW1haWxfdmVyaWZpZWQiOnRydWUsInBpbl9wb2xpY3kiOnsicmVnaW9ucyI6W3siZGVzaXJlZFJlcGxpY2F0aW9uQ291bnQiOjEsImlkIjoiRlJBMSJ9LHsiZGVzaXJlZFJlcGxpY2F0aW9uQ291bnQiOjEsImlkIjoiTllDMSJ9XSwidmVyc2lvbiI6MX0sIm1mYV9lbmFibGVkIjpmYWxzZSwic3RhdHVzIjoiQUNUSVZFIn0sImF1dGhlbnRpY2F0aW9uVHlwZSI6InNjb3BlZEtleSIsInNjb3BlZEtleUtleSI6IjgwNDZhN2U5M2EyY2QwMzU5YzI1Iiwic2NvcGVkS2V5U2VjcmV0IjoiZjkwZWQzY2FkYjA5MzU3NGYwYjk2ZDZmZTc5NjJlZTdiMDFhYWE0N2ZhODkxNWEyZjg0NzFkNzc4ZDJlYmJmMyIsImV4cCI6MTgxMTAxODczMn0.fz2XH_7ggOtwxVWUTL-yy3XkljIFU0utfdGiT93Ke1Q'

export async function uploadPDFtoPinata(pdfBlob, fileName) {
  console.log('Uploading to Pinata...', fileName)

  const formData = new FormData()
  formData.append('file', pdfBlob, fileName)

  const response = await fetch('https://uploads.pinata.cloud/v3/files', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${PINATA_JWT}`,
    },
    body: formData,
  })

  console.log('Pinata response status:', response.status)
  const data = await response.json()
  console.log('Pinata response data:', data)

  if (!response.ok) throw new Error(`Pinata error: ${JSON.stringify(data)}`)
  return data.data.cid
}

export function getIPFSUrl(cid) {
  return `https://ivory-wooden-bass-443.mypinata.cloud/ipfs/${cid}`
}
