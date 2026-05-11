import { Request, Response } from 'express';
import { Pembicara } from "../types/pembicara";

let pembicara: Pembicara[] = [];

//1. menampilkan semua pembicara
export const getAllPembicara = (req: Request, res: Response) => {
    res.json(pembicara);
};

//2. menyimpan data pembicara baru 
export const createPembicara = (req: Request, res: Response) => {
    try{
        const { nama, role } = req.body;

        // validasi jika ada data yang belum diisi 
        if (!nama || !role ) {
            return res.status(500).json({ message: "Nama dan Role harus diisi" });
        }

        // jika data sudah valid, buat event baru
        const newPembicara: Pembicara = {
            id: pembicara.length + 1,
            nama,
            role
        };

        // simpan event baru ke array pembicara
        pembicara.push(newPembicara);

        res.status(201).json(newPembicara);
    } catch (error) {
        // jika terjadi error, kirim response error
        res
            .status(500)
            .json({ message: "Terjadi kesalahan saat membuat pembicara", error });
    }
};

//3. menampilkan data pembicara berdasarkan id
export const getPembicaraById = (req: Request, res: Response) => {
    const id = Number(req.params.id);

    const data = pembicara.find(
        (item) => item.id === id
    );

    if (!data) {
        return res.status(500).json({
            message: "Pembicara tidak ditemukan",
        });
    }

    res.json(data);
};

//4. mengupdate data pembicara berdasarkan id
export const updatePembicaraById = (req: Request, res: Response) => {
    const id = Number(req.params.id);

    const { nama, role } = req.body;

    const data = pembicara.find(
        (item) => item.id === id
    );

    if (!data) {
        return res.status(500).json({
            message: "Pembicara tidak ditemukan",
        });
    }

    data.nama = nama;
    data.role = role;

    res.json({
        message: "Pembicara berhasil diupdate",
        data,
    });
};

//5. menghapus data pembicara berdasarkan id
export const deletePembicaraById = (req: Request, res: Response) => {
    const id = Number(req.params.id);

    const index  = pembicara.findIndex(
        (item) => item.id === id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Pembicara tidak ditemukan",
        });
    }

    pembicara.splice(index, 1);

    res.json({
        message: "Pembicara berhasil dihapus",
    });
};