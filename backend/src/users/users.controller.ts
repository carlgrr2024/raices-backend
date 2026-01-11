import { Controller, Patch, Param, Body, ParseIntPipe } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
	constructor(private readonly usersService: UsersService) {}

	@Patch(':id')
	async updateProfile(
		@Param('id', ParseIntPipe) id: number,
		@Body() body: any,
	) {
		const dto = {
			nombre: body.nombre,
			correo: body.correo,
			tel: body.tel,
			direc: body.direc,
			fechaNacimiento: body.fechaNacimiento,
		};

		const updated = await this.usersService.updateProfile(id, dto);
		return { success: true, user: updated };
	}
}
