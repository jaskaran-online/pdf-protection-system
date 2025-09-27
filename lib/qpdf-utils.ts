import { exec } from "child_process"
import { promisify } from "util"
import { writeFile, readFile, unlink } from "fs/promises"
import path from "path"
import { tmpdir } from "os"

const execAsync = promisify(exec)

const ENCRYPTION_PASSWORD = "1234567"

export async function encryptPDF(inputBuffer: Buffer): Promise<Buffer> {
  const tempDir = tmpdir()
  const inputPath = path.join(tempDir, `input-${Date.now()}.pdf`)
  const outputPath = path.join(tempDir, `output-${Date.now()}.pdf`)

  try {
    // Write input buffer to temporary file
    await writeFile(inputPath, inputBuffer)

    // Encrypt PDF using qpdf
    const command = `qpdf --encrypt ${ENCRYPTION_PASSWORD} ${ENCRYPTION_PASSWORD} 256 -- "${inputPath}" "${outputPath}"`
    await execAsync(command)

    // Read encrypted file
    const encryptedBuffer = await readFile(outputPath)

    return encryptedBuffer
  } finally {
    // Clean up temporary files
    try {
      await unlink(inputPath)
      await unlink(outputPath)
    } catch (error) {
      console.warn("Failed to clean up temporary files:", error)
    }
  }
}

export async function decryptPDF(encryptedBuffer: Buffer): Promise<Buffer> {
  const tempDir = tmpdir()
  const inputPath = path.join(tempDir, `encrypted-${Date.now()}.pdf`)
  const outputPath = path.join(tempDir, `decrypted-${Date.now()}.pdf`)

  try {
    // Write encrypted buffer to temporary file
    await writeFile(inputPath, encryptedBuffer)

    // Decrypt PDF using qpdf
    const command = `qpdf --password=${ENCRYPTION_PASSWORD} --decrypt "${inputPath}" "${outputPath}"`
    await execAsync(command)

    // Read decrypted file
    const decryptedBuffer = await readFile(outputPath)

    return decryptedBuffer
  } finally {
    // Clean up temporary files
    try {
      await unlink(inputPath)
      await unlink(outputPath)
    } catch (error) {
      console.warn("Failed to clean up temporary files:", error)
    }
  }
}
