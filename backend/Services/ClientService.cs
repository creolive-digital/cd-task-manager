using TaskManager.API.DTOs.Client;
using TaskManager.API.Models;
using TaskManager.API.Repositories.Interfaces;
using TaskManager.API.Services.Interfaces;

namespace TaskManager.API.Services;

public class ClientService(IClientRepository repository) : IClientService
{
    public Task<IEnumerable<Client>> GetAllAsync() => repository.GetAllAsync();

    public Task<Client?> GetByIdAsync(int id) => repository.GetByIdAsync(id);

    public Task<Client> CreateAsync(CreateClientDto dto)
    {
        var client = new Client
        {
            Name = dto.Name,
            Email = dto.Email,
            Phone = dto.Phone,
            Address = dto.Address
        };
        return repository.CreateAsync(client);
    }

    public Task<Client?> UpdateAsync(int id, CreateClientDto dto)
    {
        var updated = new Client
        {
            Name = dto.Name,
            Email = dto.Email,
            Phone = dto.Phone,
            Address = dto.Address
        };
        return repository.UpdateAsync(id, updated);
    }

    public Task<bool> DeleteAsync(int id) => repository.DeleteAsync(id);
}
