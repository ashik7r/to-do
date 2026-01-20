export const login = (request, response) => {
	response.status(200).json({message: 'Send username / email and password for verification'})
}
